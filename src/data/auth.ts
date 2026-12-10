import { supabase, supabaseUnavailableReason } from './supabase.ts'
import { fail, type DataResult } from './result.ts'

/** Reuses the existing session, else signs in anonymously. Returns the user id. */
export async function ensureSignedIn(): Promise<DataResult<string>> {
  if (!supabase) return fail('not-configured', supabaseUnavailableReason ?? 'Scores are offline.')
  if (!navigator.onLine) return fail('offline', "You're offline.")

  const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
  if (sessionError) return fail('auth', sessionError.message)
  const existing = sessionData.session?.user.id
  if (existing) return { ok: true, value: existing }

  const { data, error } = await supabase.auth.signInAnonymously()
  if (error) return fail('auth', error.message)
  const id = data.user?.id
  if (!id) return fail('auth', 'Sign-in returned no user.')
  return { ok: true, value: id }
}
