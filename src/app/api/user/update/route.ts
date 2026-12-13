import { NextRequest, NextResponse } from 'next/server';
import { updateUser } from '@/lib/supabase/db';
import { getVerifiedEmail } from '@/lib/supabase/server';
import { findUserByEmail } from '@/lib/supabase/db';
import { tr } from '@/lib/serverLang';

export async function POST(req: NextRequest) {
  try {
    const email = await getVerifiedEmail();
    if (!email) {
      return NextResponse.json({ error: tr(req, 'Non autenticato', 'Unauthorized') }, { status: 401 });
    }

    const { firstName, lastName } = await req.json();
    if (!firstName?.trim() || !lastName?.trim()) {
      return NextResponse.json({ error: tr(req, 'Nome e cognome sono obbligatori.', 'First and last name are required.') }, { status: 400 });
    }

    const user = await updateUser(email, {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
    });

    if (!user) {
      return NextResponse.json({ error: tr(req, 'Utente non trovato.', 'User not found.') }, { status: 404 });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        plan: user.plan || 'free',
      },
    });
  } catch (error) {
    console.error('Update User Error:', error);
    return NextResponse.json({ error: tr(req, 'Errore interno del server', 'Internal Server Error') }, { status: 500 });
  }
}
