import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { tr } from '@/lib/serverLang';

/**
 * Salva la nuova password su Supabase Auth per l'utente della sessione
 * aperta dal link di recupero (vedi forgot-password e /api/auth/callback).
 */
export async function POST(req: NextRequest) {
  try {
    const { password, confirmPassword } = await req.json().catch(() => ({}));

    if (typeof password !== 'string' || typeof confirmPassword !== 'string' || !password || !confirmPassword) {
      return NextResponse.json({ error: tr(req, 'Tutti i campi sono obbligatori', 'All fields are required') }, { status: 400 });
    }
    if (password !== confirmPassword) {
      return NextResponse.json({ error: tr(req, 'Le password non corrispondono', 'Passwords don\'t match') }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: tr(req, 'La password deve contenere almeno 6 caratteri', 'The password must be at least 6 characters') }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json(
        { error: tr(req, 'Link non valido o scaduto. Richiedi un nuovo link di reset.', 'Invalid or expired link. Request a new reset link.'), code: 'LINK_EXPIRED' },
        { status: 401 },
      );
    }

    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      console.error('updateUser password error:', error.message);
      const samePassword = error.message.toLowerCase().includes('different from the old');
      return NextResponse.json(
        { error: samePassword ? tr(req, 'La nuova password deve essere diversa da quella attuale', 'The new password must be different from the current one') : tr(req, 'Impossibile aggiornare la password, riprova.', "Couldn't update the password, try again.") },
        { status: 400 },
      );
    }

    return NextResponse.json({ message: tr(req, 'Password aggiornata', 'Password updated') });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json({ error: tr(req, 'Errore del server', 'Server error') }, { status: 500 });
  }
}
