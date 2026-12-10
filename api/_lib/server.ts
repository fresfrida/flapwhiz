import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import Stripe from 'stripe'
import type { ApiError } from '../../shared/types.js'

export function json<T>(body: T, status = 200): Response {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

export function apiError(status: number, error: string): Response {
  return json<ApiError>({ error }, status)
}

export type Ctx =
  | { ok: true; userId: string; admin: SupabaseClient; stripe: Stripe }
  | { ok: false; response: Response }

/**
 * Checks env, test mode and the caller's Supabase access token.
 * Returns the verified user id plus server clients, or the error response to send.
 */
export async function authorize(request: Request): Promise<Ctx> {
  const auth = request.headers.get('authorization') ?? ''
  const token = auth.startsWith('Bearer ') ? auth.slice('Bearer '.length).trim() : ''
  if (!token) return { ok: false, response: apiError(401, 'Sign-in required') }

  const supabaseUrl = process.env.SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const stripeKey = process.env.STRIPE_SECRET_KEY
  if (!supabaseUrl || !serviceKey || !stripeKey) {
    return { ok: false, response: apiError(500, 'Server is not configured') }
  }
  if (!stripeKey.startsWith('sk_test_')) return { ok: false, response: apiError(500, 'Test mode only') }

  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
  const { data, error } = await admin.auth.getUser(token)
  if (error || !data.user) return { ok: false, response: apiError(401, 'Sign-in required') }

  return { ok: true, userId: data.user.id, admin, stripe: new Stripe(stripeKey) }
}
