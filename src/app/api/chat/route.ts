import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { addTokens, peekTokens } from '@/lib/rateLimiter';
import { getAuthUser } from '@/lib/api-auth';
import { GUEST_COOKIE, generateGuestId } from '@/lib/guestSession';
import { findUserByEmail, updateUser } from '@/lib/supabase/db';
import { chatWithAI, chatWithAIStream, type ChatMessage } from '@/lib/ai-provider';
import {
  GUEST_DAILY_TOKEN_BUDGET,
  estimateMessagesTokens,
  estimateTokens,
  getPlanTokenBudget,
  isNewMonth,
} from '@/lib/tokenBudget';
import { getPlanLimits, isAnalysisAllowed } from '@/lib/planLimits';

const GUEST_WINDOW_MS = 24 * 60 * 60 * 1000;

/**
 * Budget giornaliero per IP degli ospiti. Il cookie da solo non basta:
 * un client che non lo rimanda otterrebbe un budget nuovo a ogni richiesta.
 * Il tetto per IP è più alto del budget per cookie per non penalizzare
 * reti condivise (uffici, scuole, NAT mobile).
 */
const GUEST_IP_DAILY_TOKEN_BUDGET = GUEST_DAILY_TOKEN_BUDGET * 3;

function guestKeys(guestId: string, ip: string) {
  return {
    cookie: `guest-tokens:${guestId}`,
    ip: `guest-ip-tokens:${ip}`,
  };
}

/** IP del client: su Vercel `x-real-ip`, altrimenti il primo di `x-forwarded-for`. */
function clientIp(req: NextRequest): string {
  const real = req.headers.get('x-real-ip')?.trim();
  if (real) return real;
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || 'unknown';
}

async function checkGuestQuota(guestId: string, ip: string) {
  // Pre-check: token rimasti oggi, il minimo tra il budget del cookie e quello dell'IP.
  const keys = guestKeys(guestId, ip);
  const [byCookie, byIp] = await Promise.all([
    peekTokens(keys.cookie, GUEST_WINDOW_MS, GUEST_DAILY_TOKEN_BUDGET),
    peekTokens(keys.ip, GUEST_WINDOW_MS, GUEST_IP_DAILY_TOKEN_BUDGET),
  ]);
  return {
    allowed: byCookie.allowed && byIp.allowed,
    remaining: Math.min(byCookie.remaining, byIp.remaining),
  };
}

export async function POST(req: NextRequest) {
  try {
    // Autenticazione: sessione cookie (webapp) oppure Bearer token (estensione)
    const authUser = await getAuthUser(req);
    const email = authUser?.email || null;
    const body: { messages?: unknown[]; stream?: boolean; analysisType?: string; totalChars?: number } = await req.json();
    const messages = body.messages;
    const wantsStream = body.stream !== false;
    const analysisType = body.analysisType || 'full';

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: 'messages array is required' }), {
        status: 400,
        headers: { 'content-type': 'application/json' },
      });
    }

    // Il modello lo decide il server: un valore scelto dal client permetterebbe
    // di usare modelli costosi a spese del progetto.
    const model = process.env.AI_MODEL || 'qwen/qwen3-coder-plus:free';
    let setGuestCookie: string | null = null;
    let guestId: string | null = null;
    const ip = clientIp(req);
    let plan: string | null = null;

    // Stima dei token di input (conosciuti prima della risposta)
    const inputTokens = estimateMessagesTokens(messages as ChatMessage[]);

    // Limite caratteri in base al piano (anche per guest)
    const provisionalPlan = email ? undefined : 'guest';
    // Per gli autenticati il plan verrà risolto dopo, ma applichiamo subito un controllo generico
    // per evitare payload enormi.
    const guestLimits = getPlanLimits('guest');
    const totalInputChars = (messages as ChatMessage[]).reduce((acc, m) => acc + (m.content?.length || 0), 0);
    const checkCharsLimit = (planId: string | null) => {
      const limits = getPlanLimits(planId);
      if (totalInputChars > limits.maxTotalChars) {
        return limits;
      }
      return null;
    };
    // Pre-check guest (per utenti non autenticati)
    if (!email) {
      const exceeded = checkCharsLimit('guest');
      if (exceeded) {
        return new Response(
          JSON.stringify({
            error: `Input troppo lungo per il piano Ospite (max ${exceeded.maxTotalChars.toLocaleString('it-IT')} caratteri). Registrati gratuitamente per limiti più alti.`,
            code: 'PLAN_LIMIT',
          }),
          { status: 429, headers: { 'content-type': 'application/json' } },
        );
      }
      if (!isAnalysisAllowed('guest', analysisType)) {
        return new Response(
          JSON.stringify({
            error: `Il tipo di analisi "${analysisType}" non è disponibile per il piano Ospite. Registrati per sbloccare più tipi.`,
            code: 'PLAN_LIMIT',
          }),
          { status: 403, headers: { 'content-type': 'application/json' } },
        );
      }
    }

    if (!email) {
      const cookieStore = await cookies();
      guestId = cookieStore.get(GUEST_COOKIE)?.value || null;
      if (!guestId) {
        guestId = generateGuestId();
        setGuestCookie = guestId;
      }

      const rl = await checkGuestQuota(guestId, ip);
      if (!rl.allowed || inputTokens >= rl.remaining) {
        return new Response(
          JSON.stringify({
            error: 'Hai esaurito i token giornalieri ospite. Crea un account gratuito per più capacità mensile.',
            code: 'GUEST_LIMIT',
            remainingTokens: Math.max(0, rl.remaining - inputTokens),
          }),
          { status: 429, headers: { 'content-type': 'application/json' } },
        );
      }
    } else {
      const user = await findUserByEmail(email);
      if (!user) {
        return new Response(JSON.stringify({ error: 'Utente non trovato.' }), {
          status: 404,
          headers: { 'content-type': 'application/json' },
        });
      }

      plan = user.plan || 'free';
      const limits = getPlanLimits(plan);
      // Verifica tipo di analisi consentito per il piano
      if (!isAnalysisAllowed(plan, analysisType)) {
        return new Response(
          JSON.stringify({
            error: `Il tipo di analisi "${analysisType}" richiede il piano Pro o superiore. Il tuo piano attuale (${plan}) consente solo: ${(limits.allowedAnalysisTypes as string[]).join(', ')}.`,
            code: 'PLAN_LIMIT',
          }),
          { status: 403, headers: { 'content-type': 'application/json' } },
        );
      }
      // Verifica lunghezza input vs piano
      const exceeded = checkCharsLimit(plan);
      if (exceeded) {
        return new Response(
          JSON.stringify({
            error: `Input troppo lungo per il piano ${plan} (max ${exceeded.maxTotalChars.toLocaleString('it-IT')} caratteri). Passa a un piano superiore.`,
            code: 'PLAN_LIMIT',
          }),
          { status: 429, headers: { 'content-type': 'application/json' } },
        );
      }
      const budget = getPlanTokenBudget(plan);

      if (budget !== null) {
        // Reset mensile: se il periodo salvato non è il mese corrente, azzera.
        let tokensUsed = user.tokens_used_month || 0;
        if (isNewMonth(user.tokens_period_start)) {
          tokensUsed = 0;
          await updateUser(email, {
            tokens_used_month: 0,
            tokens_period_start: new Date().toISOString(),
          }).catch(() => {});
        }

        const remaining = Math.max(0, budget - tokensUsed);
        if (inputTokens >= remaining) {
          return new Response(
            JSON.stringify({
              error:
                plan === 'free'
                  ? `Hai esaurito i token mensili del piano Free. Passa a Starter o Pro per continuare.`
                  : `Hai esaurito i token mensili del tuo piano (${plan}). Effettua l'upgrade per più capacità.`,
              code: 'PLAN_LIMIT',
              remainingTokens: 0,
            }),
            { status: 429, headers: { 'content-type': 'application/json' } },
          );
        }
      }
    }

    const consumeTokens = async (outputContent: string) => {
      const outputTokens = estimateTokens(outputContent);
      const total = inputTokens + outputTokens;

      if (email && plan) {
        const budget = getPlanTokenBudget(plan);
        if (budget !== null) {
          const user = await findUserByEmail(email).catch(() => null);
          if (user) {
            const current = isNewMonth(user.tokens_period_start) ? 0 : (user.tokens_used_month || 0);
            await updateUser(email, {
              tokens_used_month: current + total,
              tokens_period_start: new Date().toISOString(),
            }).catch(() => {});
          }
        }
        return;
      }

      if (guestId) {
        const keys = guestKeys(guestId, ip);
        await Promise.all([
          addTokens(keys.cookie, GUEST_WINDOW_MS, GUEST_DAILY_TOKEN_BUDGET, total).catch(() => {}),
          addTokens(keys.ip, GUEST_WINDOW_MS, GUEST_IP_DAILY_TOKEN_BUDGET, total).catch(() => {}),
        ]);
      }
    };

    if (!wantsStream) {
      try {
        const result = await chatWithAI({ messages: messages as ChatMessage[], model });
        await consumeTokens(result.content);

        const res = new Response(JSON.stringify({ message: { content: result.content } }), {
          headers: { 'content-type': 'application/json' },
        });
        if (setGuestCookie) {
          res.headers.set('set-cookie', `${GUEST_COOKIE}=${setGuestCookie}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${60 * 60 * 24 * 365}`);
        }
        return res;
      } catch (error) {
        console.error('AI Provider error:', error);
        return new Response(
          JSON.stringify({
            error: error instanceof Error ? error.message : 'Impossibile contattare il motore AI. Verifica la configurazione o riprova più tardi.',
            code: 'AI_ERROR',
          }),
          { status: 500, headers: { 'content-type': 'application/json' } },
        );
      }
    }

    try {
      const aiResponse = await chatWithAIStream({ messages: messages as ChatMessage[], model });
      const aiReader = aiResponse.body?.getReader();
      const decoder = new TextDecoder();
      let streamedText = '';

      const stream = new ReadableStream({
        async start(controller) {
          if (!aiReader) {
            controller.close();
            return;
          }

          try {
            while (true) {
              const { done, value } = await aiReader.read();
              if (done) break;
              streamedText += decoder.decode(value, { stream: true });
              controller.enqueue(value);
            }
          } catch (err) {
            console.error('Stream proxy error:', err);
          } finally {
            await consumeTokens(streamedText);
            controller.close();
          }
        },
        cancel() {
          aiReader?.cancel().catch(() => {});
        },
      });

      const res = new Response(stream, {
        headers: {
          'content-type': 'text/event-stream',
          'cache-control': 'no-cache',
          connection: 'keep-alive',
        },
      });
      if (setGuestCookie) {
        res.headers.set('set-cookie', `${GUEST_COOKIE}=${setGuestCookie}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${60 * 60 * 24 * 365}`);
      }
      return res;
    } catch (error) {
      console.error('AI Provider stream error:', error);
      return new Response(
        JSON.stringify({
          error: error instanceof Error ? error.message : 'Impossibile contattare il motore AI. Verifica la configurazione o riprova più tardi.',
          code: 'AI_ERROR',
        }),
        { status: 500, headers: { 'content-type': 'application/json' } },
      );
    }
  } catch (error) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({
        error: 'Impossibile contattare il motore AI. Verifica la configurazione o riprova più tardi.',
        code: 'AI_ERROR',
      }),
      { status: 500, headers: { 'content-type': 'application/json' } },
    );
  }
}
