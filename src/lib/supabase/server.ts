import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing sessions.
          }
        },
      },
    },
  );
}

/**
 * Utente della sessione cookie, verificato da Supabase Auth.
 *
 * Non usare `auth.getSession()` lato server: legge il cookie senza
 * verificarne la firma, quindi un cookie costruito a mano con l'email di
 * un altro utente verrebbe accettato. `getUser()` valida il token con il
 * server di Supabase Auth.
 */
export async function getVerifiedUser() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;
  return user;
}

/** Email dell'utente verificato, normalizzata, oppure null. */
export async function getVerifiedEmail(): Promise<string | null> {
  const user = await getVerifiedUser();
  return user?.email ? user.email.toLowerCase().trim() : null;
}
