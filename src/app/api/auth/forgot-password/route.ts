import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { once as rateOnce } from '@/lib/rateLimiter';
import { clientIp } from '@/lib/clientIp';
import { RESET_PENDING_COOKIE } from '@/lib/authCookies';
import { tr } from '@/lib/serverLang';

const HOUR_MS = 60 * 60 * 1000;
const PER_EMAIL_HOUR = 3;
const PER_IP_HOUR = 10;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Stessa risposta sia che l'email esista sia che no, per non rivelare chi è registrato.
const GENERIC_MESSAGE = {
  it: "Se l'email esiste, riceverai le istruzioni per il reset.",
  en: "If the email exists, you'll receive reset instructions.",
};

function siteUrlFrom(req: NextRequest): string {
  const forwardedHost = req.headers.get('x-forwarded-host');
  const forwardedProto = req.headers.get('x-forwarded-proto') || 'https';
  if (forwardedHost) return `${forwardedProto}://${forwardedHost}`;
  const host = req.headers.get('host');
  if (host && (host.startsWith('localhost') || host.startsWith('127.0.0.1'))) return `http://${host}`;
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl && !envUrl.includes('localhost')) return envUrl.replace(/\/$/, '');
  return 'https://semplycode.vercel.app';
}

/**
 * Avvia il reset con Supabase Auth: Supabase manda l'email di recupero; il
 * link passa da /api/auth/callback (lo stesso indirizzo dell'OAuth, già tra
 * i Redirect URL ammessi), che apre una sessione e, trovando il cookie
 * RESET_PENDING_COOKIE, porta a /reset-password. Lì la nuova password viene
 * salvata su Supabase Auth, la stessa che usa il login.
 */
export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json().catch(() => ({ email: undefined }));
    if (typeof email !== 'string' || !email.trim()) {
      return NextResponse.json({ error: tr(req, 'Email obbligatoria', 'Email is required') }, { status: 400 });
    }
    const normalized = email.toLowerCase().trim();
    if (normalized.length > 254 || !EMAIL_RE.test(normalized)) {
      return NextResponse.json({ error: tr(req, 'Email non valida', 'Invalid email') }, { status: 400 });
    }

    const byIp = await rateOnce(`reset:ip:${clientIp(req)}`, HOUR_MS, PER_IP_HOUR);
    const byEmail = byIp.allowed ? await rateOnce(`reset:${normalized}`, HOUR_MS, PER_EMAIL_HOUR) : byIp;
    if (!byIp.allowed || !byEmail.allowed) {
      return NextResponse.json({ error: tr(req, 'Troppe richieste, riprova più tardi.', 'Too many requests, try again later.') }, { status: 429 });
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(normalized, {
      redirectTo: `${siteUrlFrom(req)}/api/auth/callback`,
    });
    if (error) {
      // Non lo mostriamo al client: risponderebbe in modo diverso per email
      // esistenti e non, oppure esporrebbe dettagli del provider.
      console.error('resetPasswordForEmail error:', error.message);
    }

    const res = NextResponse.json({ message: tr(req, GENERIC_MESSAGE.it, GENERIC_MESSAGE.en) });
    res.cookies.set(RESET_PENDING_COOKIE, '1', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60, // il link di Supabase scade in un'ora
    });
    return res;
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ error: tr(req, 'Errore del server', 'Server error') }, { status: 500 });
  }
}
