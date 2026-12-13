import { NextRequest, NextResponse } from 'next/server';
import { once as rateOnce } from '@/lib/rateLimiter';
import { createClient } from '@/lib/supabase/server';
import { clientIp } from '@/lib/clientIp';

// Per email: al massimo 3 codici al minuto e 10 all'ora.
const PER_EMAIL_MINUTE = { windowMs: 60 * 1000, max: 3 };
const PER_EMAIL_HOUR = { windowMs: 60 * 60 * 1000, max: 10 };
// Per IP: limita chi prova a inondare di email indirizzi diversi.
const PER_IP_HOUR = { windowMs: 60 * 60 * 1000, max: 20 };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function tooMany(reset: number) {
  return NextResponse.json(
    { error: 'Attendi prima di richiedere un nuovo codice.', reset },
    { status: 429 },
  );
}

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json().catch(() => ({ email: undefined }));
    if (typeof email !== 'string' || !email.trim()) {
      return NextResponse.json({ error: 'Email obbligatoria' }, { status: 400 });
    }

    const normalized = email.toLowerCase().trim();
    if (normalized.length > 254 || !EMAIL_RE.test(normalized)) {
      return NextResponse.json({ error: 'Email non valida' }, { status: 400 });
    }

    // I limiti vanno controllati PRIMA di inviare l'email, altrimenti non
    // impediscono niente.
    const ip = clientIp(req);
    const byIp = await rateOnce(`login-code:ip:${ip}`, PER_IP_HOUR.windowMs, PER_IP_HOUR.max);
    if (!byIp.allowed) return tooMany(byIp.reset);
    const byMinute = await rateOnce(`login-code:${normalized}`, PER_EMAIL_MINUTE.windowMs, PER_EMAIL_MINUTE.max);
    if (!byMinute.allowed) return tooMany(byMinute.reset);
    const byHour = await rateOnce(`login-code:h:${normalized}`, PER_EMAIL_HOUR.windowMs, PER_EMAIL_HOUR.max);
    if (!byHour.allowed) return tooMany(byHour.reset);

    const forwardedHost = req.headers.get('x-forwarded-host');
    const forwardedProto = req.headers.get('x-forwarded-proto') || 'https';
    const siteUrl = forwardedHost
      ? `${forwardedProto}://${forwardedHost}`
      : (process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes('localhost')
          ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
          : 'https://semplycode.vercel.app');
    const supabase = await createClient();

    const { error: otpError } = await supabase.auth.signInWithOtp({
      email: normalized,
      options: {
        emailRedirectTo: `${siteUrl}/login`,
      },
    });

    if (otpError) {
      console.error('Supabase OTP error:', otpError);
      return NextResponse.json({ error: 'Impossibile inviare il codice, riprova tra poco.' }, { status: 400 });
    }

    // La riga in `users` viene creata da verify-login-code, solo dopo che
    // il codice è stato verificato: così non si creano utenti per email altrui.
    return NextResponse.json({
      message: "Se l'email esiste, hai ricevuto un codice di accesso.",
      remaining: byMinute.remaining,
      reset: byMinute.reset,
    });
  } catch (error) {
    console.error('send-login-code error:', error);
    return NextResponse.json({ error: 'Errore interno del server' }, { status: 500 });
  }
}
