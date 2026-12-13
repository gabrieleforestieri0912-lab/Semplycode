import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/api-auth';
import { getServiceClient } from '@/lib/supabase/service';
import { findUserByEmail } from '@/lib/supabase/db';
import { computeInsights, type InsightChat } from '@/lib/insights';
import { getPlanTokenBudget, isNewMonth, TOKENS_PER_CREDIT } from '@/lib/tokenBudget';
import { tr } from '@/lib/serverLang';

/** Chat lette al massimo per l'analisi (le più recenti). */
const MAX_CHATS = 500;

/**
 * Dati della dashboard: analisi delle sessioni di chat (lib/insights.ts),
 * stato del cassetto e crediti. Restituisce solo aggregati, mai i messaggi.
 */
export async function GET(req: NextRequest) {
  const authUser = await getAuthUser(req);
  if (!authUser) {
    return NextResponse.json({ error: tr(req, 'Non autenticato', 'Not signed in') }, { status: 401 });
  }
  const email = authUser.email;
  const timeZone = req.nextUrl.searchParams.get('tz');

  try {
    const supabase = getServiceClient();
    const [chatsRes, notesRes, user] = await Promise.all([
      supabase
        .from('chat_history')
        .select('id,title,language,messages,created_at,updated_at')
        .eq('user_id', email)
        .order('updated_at', { ascending: false })
        .limit(MAX_CHATS),
      supabase.from('notes').select('leitner_box,next_review_at').eq('user_id', email),
      findUserByEmail(email),
    ]);
    if (chatsRes.error) throw chatsRes.error;

    const insights = computeInsights((chatsRes.data ?? []) as InsightChat[], { timeZone });

    const now = Date.now();
    const notes = notesRes.data ?? [];
    const byBox = [0, 0, 0, 0, 0];
    let due = 0;
    for (const n of notes) {
      const box = Math.min(4, Math.max(0, Number(n.leitner_box) || 0));
      byBox[box]++;
      if (n.next_review_at && new Date(n.next_review_at).getTime() <= now) due++;
    }

    const plan = user?.plan || 'free';
    const budget = getPlanTokenBudget(plan);
    const used = user && !isNewMonth(user.tokens_period_start) ? user.tokens_used_month || 0 : 0;

    return NextResponse.json({
      ...insights,
      truncated: (chatsRes.data?.length ?? 0) >= MAX_CHATS,
      notes: { total: notes.length, due, byBox },
      credits: {
        plan,
        used: Math.round(used / TOKENS_PER_CREDIT),
        limit: budget === null ? null : Math.round(budget / TOKENS_PER_CREDIT),
      },
      user: { firstName: user?.first_name || '', email },
    });
  } catch (error) {
    console.error('dashboard insights error:', error);
    return NextResponse.json({ error: tr(req, 'Impossibile caricare i dati.', "Couldn't load the data.") }, { status: 500 });
  }
}
