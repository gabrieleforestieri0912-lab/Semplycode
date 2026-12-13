import { normalizePlan, type PlanId } from '@/lib/planLimits';

/**
 * Livello di supporto per piano. È quello che i prezzi promettono:
 * - Starter: supporto via email (rispondiamo all'email dell'account)
 * - Pro e Team: supporto prioritario (le richieste arrivano marcate come
 *   prioritarie e si leggono per prime)
 * - Free e ospiti: il modulo funziona, senza un impegno di risposta
 */
export type SupportTier = 'standard' | 'email' | 'priority';

export function supportTier(plan?: string | null): SupportTier {
  const p: PlanId = normalizePlan(plan);
  if (p === 'pro' || p === 'enterprise') return 'priority';
  if (p === 'starter') return 'email';
  return 'standard';
}
