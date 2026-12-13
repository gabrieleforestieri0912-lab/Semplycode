/**
 * Cookie impostato da /api/auth/forgot-password: dice a /api/auth/callback
 * che il link appena aperto è un recupero password, così porta a
 * /reset-password invece che alla home.
 */
export const RESET_PENDING_COOKIE = 'sc_reset_pending';
