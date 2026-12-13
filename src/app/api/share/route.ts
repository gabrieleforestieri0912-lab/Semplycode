import { NextRequest, NextResponse } from 'next/server';
import { createShareLink } from '@/lib/supabase/db';
import { getAuthUser } from '@/lib/api-auth';
import { once as rateOnce } from '@/lib/rateLimiter';
import { clientIp } from '@/lib/clientIp';

/** Durata fissa di un link: non la decide il client. */
const SHARE_DAYS = 7;
const MAX_TITLE = 200;
const MAX_LANGUAGE = 40;
const MAX_ANALYSIS = 100_000;

const HOUR_MS = 60 * 60 * 1000;
const MAX_LINKS_PER_HOUR_GUEST = 10;
const MAX_LINKS_PER_HOUR_USER = 30;

type SharePayload = { title?: string; language?: string; analysis: string };

/**
 * Accetta solo la forma che la pagina /share sa mostrare, con limiti di
 * lunghezza: senza, l'endpoint ospitava contenuti arbitrari sul nostro dominio.
 */
function parsePayload(raw: unknown): SharePayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const { title, language, analysis } = raw as Record<string, unknown>;
  if (typeof analysis !== 'string' || !analysis.trim() || analysis.length > MAX_ANALYSIS) return null;
  if (title !== undefined && (typeof title !== 'string' || title.length > MAX_TITLE)) return null;
  if (language !== undefined && (typeof language !== 'string' || language.length > MAX_LANGUAGE)) return null;
  return { title, language, analysis };
}

export async function POST(req: NextRequest) {
  try {
    const body: { payload?: unknown } = await req.json().catch(() => ({}));
    const payload = parsePayload(body.payload);
    if (!payload) {
      return NextResponse.json({ error: 'Contenuto da condividere non valido' }, { status: 400 });
    }

    // Il proprietario viene dalla sessione, mai dal corpo della richiesta.
    const authUser = await getAuthUser(req);
    const owner = authUser?.email ?? null;
    const rl = owner
      ? await rateOnce(`share:user:${owner}`, HOUR_MS, MAX_LINKS_PER_HOUR_USER)
      : await rateOnce(`share:ip:${clientIp(req)}`, HOUR_MS, MAX_LINKS_PER_HOUR_GUEST);
    if (!rl.allowed) {
      return NextResponse.json({ error: 'Troppi link creati, riprova più tardi' }, { status: 429 });
    }

    const doc = await createShareLink({ payload, userId: owner ?? undefined, days: SHARE_DAYS });
    const forwardedHost = req.headers.get('x-forwarded-host');
    const forwardedProto = req.headers.get('x-forwarded-proto') || 'https';
    const base = forwardedHost
      ? `${forwardedProto}://${forwardedHost}`
      : (process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes('localhost')
          ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
          : 'https://semplycode.vercel.app');
    const url = `${base}/share/${doc.token}`;
    return NextResponse.json({ url, token: doc.token });
  } catch (e) {
    console.error('Share create error', e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
