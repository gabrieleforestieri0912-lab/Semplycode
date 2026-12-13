import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { once as rateOnce } from '@/lib/rateLimiter';
import { getAuthUser } from '@/lib/api-auth';
import { findUserByEmail } from '@/lib/supabase/db';
import { clientIp } from '@/lib/clientIp';
import { supportTier, type SupportTier } from '@/lib/support';
import { tr } from '@/lib/serverLang';

let resend: Resend | undefined;
if (process.env.RESEND_API_KEY) {
  resend = new Resend(process.env.RESEND_API_KEY);
}

const FEEDBACK_TO = process.env.FEEDBACK_TO_EMAIL || 'gabriele.forestieri0912@gmail.com';
const FEEDBACK_FROM = process.env.FEEDBACK_FROM_EMAIL || 'Semplycode <onboarding@resend.dev>';

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

const CATEGORIES = new Set(['general', 'bug', 'feature', 'support', 'other']);

const TIER_PREFIX: Record<SupportTier, string> = {
  priority: '[PRIORITÀ · Pro] ',
  email: '[Starter] ',
  standard: '',
};

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function POST(req: NextRequest) {
  try {
    const { name, email, category, message } = (await req.json()) as {
      name?: string;
      email?: string;
      category?: string;
      message?: string;
    };

    // Utente loggato: la risposta va all'email verificata dell'account e la
    // richiesta porta il livello di supporto del suo piano (vedi lib/support.ts).
    const authUser = await getAuthUser(req);
    const account = authUser ? await findUserByEmail(authUser.email).catch(() => null) : null;
    const plan = authUser ? account?.plan || 'free' : 'guest';
    const tier: SupportTier = authUser ? supportTier(plan) : 'standard';

    const cleanName = (name || '').trim().slice(0, 100);
    const cleanEmail = (authUser?.email || email || '').trim().slice(0, 200);
    const cleanCategory = (category || 'general').trim();
    const cleanMessage = (message || '').trim().slice(0, 5000);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return NextResponse.json({ error: tr(req, 'Nome, email e messaggio sono obbligatori.', 'Name, email and message are required.') }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: tr(req, 'Email non valida.', 'Invalid email.') }, { status: 400 });
    }
    if (!CATEGORIES.has(cleanCategory)) {
      return NextResponse.json({ error: tr(req, 'Categoria non valida.', 'Invalid category.') }, { status: 400 });
    }

    const rlKey = authUser ? `feedback:user:${authUser.email}` : `feedback:${clientIp(req)}`;
    const rl = await rateOnce(rlKey, RATE_LIMIT_WINDOW_MS, RATE_LIMIT_MAX);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: tr(req, 'Troppi feedback inviati. Riprova più tardi.', 'Too many messages sent. Try again later.'), remaining: rl.remaining, reset: rl.reset },
        { status: 429 }
      );
    }

    if (!resend) {
      console.error('feedback error: RESEND_API_KEY mancante');
      return NextResponse.json({ error: tr(req, 'Servizio email non configurato.', 'The email service isn\'t configured.'), fallback: true }, { status: 503 });
    }

    const { error } = await resend.emails.send({
      from: FEEDBACK_FROM,
      to: [FEEDBACK_TO],
      replyTo: cleanEmail,
      subject: `${TIER_PREFIX[tier]}[Semplycode] ${cleanCategory === 'support' ? 'Supporto' : 'Feedback'} (${cleanCategory}) — ${cleanName}`,
      // I client di posta mostrano le richieste Pro come ad alta priorità.
      headers: tier === 'priority' ? { 'X-Priority': '1 (Highest)', Importance: 'high' } : undefined,
      text:
        `Nome: ${cleanName}\n` +
        `Email: ${cleanEmail}${authUser ? ' (account verificato)' : ''}\n` +
        `Piano: ${plan}\n` +
        `Categoria: ${cleanCategory}\n\n` +
        `Messaggio:\n${cleanMessage}`,
      html:
        `<p><strong>Nome:</strong> ${esc(cleanName)}<br/>` +
        `<strong>Email:</strong> ${esc(cleanEmail)}${authUser ? ' (account verificato)' : ''}<br/>` +
        `<strong>Piano:</strong> ${esc(plan)}<br/>` +
        `<strong>Categoria:</strong> ${esc(cleanCategory)}</p>` +
        `<p><strong>Messaggio:</strong></p>` +
        `<p>${esc(cleanMessage).replace(/\n/g, '<br/>')}</p>`,
    });

    if (error) {
      console.error('feedback resend error:', error);
      return NextResponse.json({ error: tr(req, 'Invio non riuscito. Riprova più tardi.', 'Sending failed. Try again later.'), fallback: true }, { status: 502 });
    }

    return NextResponse.json({ ok: true, tier });
  } catch (error) {
    console.error('feedback error:', error);
    return NextResponse.json(
      {
        error: tr(req, 'Errore interno del server', 'Internal server error'),
        details: process.env.NODE_ENV === 'development' ? (error as Error).message : undefined,
      },
      { status: 500 }
    );
  }
}
