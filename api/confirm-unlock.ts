import type { ConfirmUnlockRequest, ConfirmUnlockResponse } from '../shared/types.js'
import { apiError, authorize, json } from './_lib/server.js'

/**
 * Confirms a returned Checkout Session and unlocks the extra skins.
 * Unlocks only when Stripe says paid AND the session belongs to the verified caller. Idempotent.
 */
export async function POST(request: Request): Promise<Response> {
  const ctx = await authorize(request)
  if (!ctx.ok) return ctx.response

  let body: Partial<ConfirmUnlockRequest>
  try {
    body = (await request.json()) as Partial<ConfirmUnlockRequest>
  } catch {
    return apiError(400, 'Invalid JSON body')
  }
  const sessionId = typeof body.sessionId === 'string' ? body.sessionId : ''
  if (!sessionId.startsWith('cs_')) return apiError(400, 'Missing or invalid sessionId')

  let session
  try {
    session = await ctx.stripe.checkout.sessions.retrieve(sessionId)
  } catch {
    return apiError(400, 'Unknown checkout session')
  }
  if (session.client_reference_id !== ctx.userId) return apiError(403, 'This payment belongs to another player')
  if (session.payment_status !== 'paid') return apiError(402, 'Payment not completed')

  const { error } = await ctx.admin.from('profiles').upsert({
    user_id: ctx.userId,
    extra_skins_unlocked: true,
    stripe_session_id: session.id,
    updated_at: new Date().toISOString(),
  })
  if (error) return apiError(500, `Could not save unlock: ${error.message}`)

  return json<ConfirmUnlockResponse>({ unlocked: true })
}
