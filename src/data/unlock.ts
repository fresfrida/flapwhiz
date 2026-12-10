import type { ApiError, CheckoutResponse, ConfirmUnlockRequest, ConfirmUnlockResponse } from '../../shared/types.ts'
import { supabase, supabaseUnavailableReason } from './supabase.ts'
import { ensureSignedIn } from './auth.ts'
import { fail, type DataResult } from './result.ts'

async function accessToken(): Promise<DataResult<string>> {
  if (!supabase) return fail('not-configured', supabaseUnavailableReason ?? 'Scores are offline.')
  const signed = await ensureSignedIn()
  if (!signed.ok) return { ok: false, error: signed.error }
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  return token ? { ok: true, value: token } : fail('auth', 'No session token.')
}

async function postApi<TReq, TRes>(path: string, body: TReq): Promise<DataResult<TRes>> {
  const token = await accessToken()
  if (!token.ok) return { ok: false, error: token.error }
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token.value}` },
      body: JSON.stringify(body),
    })
    const data = (await res.json().catch(() => null)) as TRes | ApiError | null
    if (!res.ok || data === null) {
      const msg = data && 'error' in (data as ApiError) ? (data as ApiError).error : `Server error ${res.status}`
      return fail('rejected', msg)
    }
    return { ok: true, value: data as TRes }
  } catch (e) {
    return fail(navigator.onLine ? 'network' : 'offline', e instanceof Error ? e.message : 'Network error')
  }
}

/** Creates a Stripe Checkout Session on the server; returns the URL to send the player to. */
export async function startCheckout(): Promise<DataResult<string>> {
  const res = await postApi<Record<string, never>, CheckoutResponse>('/api/checkout', {})
  return res.ok ? { ok: true, value: res.value.url } : res
}

/** Asks the server to confirm a returned Checkout Session; true only when the server unlocked. */
export async function confirmUnlock(sessionId: string): Promise<DataResult<boolean>> {
  const res = await postApi<ConfirmUnlockRequest, ConfirmUnlockResponse>('/api/confirm-unlock', { sessionId })
  return res.ok ? { ok: true, value: res.value.unlocked === true } : res
}

/** Reads this player's unlock flag. No session yet means not unlocked (no sign-in forced). */
export async function fetchUnlocked(): Promise<DataResult<boolean>> {
  if (!supabase) return fail('not-configured', supabaseUnavailableReason ?? 'Scores are offline.')
  const { data: s } = await supabase.auth.getSession()
  const userId = s.session?.user.id
  if (!userId) return { ok: true, value: false }
  const { data, error } = await supabase
    .from('profiles')
    .select('extra_skins_unlocked')
    .eq('user_id', userId)
    .maybeSingle<{ extra_skins_unlocked: boolean }>()
  if (error) return fail('network', error.message)
  return { ok: true, value: data?.extra_skins_unlocked === true }
}
