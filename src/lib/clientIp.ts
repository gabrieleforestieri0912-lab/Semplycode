import type { NextRequest } from 'next/server';

/**
 * IP del client per i limiti di frequenza.
 * Su Vercel `x-real-ip` è impostato dalla piattaforma; in alternativa il primo
 * indirizzo di `x-forwarded-for`. In locale può mancare: tutto finisce su
 * 'unknown', che resta comunque un contatore condiviso.
 */
export function clientIp(req: NextRequest): string {
  const real = req.headers.get('x-real-ip')?.trim();
  if (real) return real;
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || 'unknown';
}
