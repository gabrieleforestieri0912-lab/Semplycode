import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

/**
 * Salva la nuova password su Supabase Auth per l'utente della sessione
 * aperta dal link di recupero (vedi forgot-password e /api/auth/callback).
 */
export async function POST(req: NextRequest) {
  try {
    const { password, confirmPassword } = await req.json().catch(() => ({}));

    if (typeof password !== 'string' || typeof confirmPassword !== 'string' || !password || !confirmPassword) {
      return NextResponse.json({ error: 'Tutti i campi sono obbligatori' }, { status: 400 });
    }
    if (password !== confirmPassword) {
      return NextResponse.json({ error: 'Le password non corrispondono' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'La password deve contenere almeno 6 caratteri' }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Link non valido o scaduto. Richiedi un nuovo link di reset.', code: 'LINK_EXPIRED' },
        { status: 401 },
      );
    }

    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      console.error('updateUser password error:', error.message);
      const samePassword = error.message.toLowerCase().includes('different from the old');
      return NextResponse.json(
        { error: samePassword ? 'La nuova password deve essere diversa da quella attuale' : 'Impossibile aggiornare la password, riprova.' },
        { status: 400 },
      );
    }

    return NextResponse.json({ message: 'Password aggiornata' });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json({ error: 'Errore del server' }, { status: 500 });
  }
}
