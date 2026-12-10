import type { CheckoutResponse } from '../shared/types.js'
import { UNLOCK_CANCELLED, UNLOCK_PRICE, UNLOCK_QUERY_PARAM } from '../src/config/unlock.js'
import { apiError, authorize, json } from './_lib/server.js'

/** Creates a Stripe Checkout Session (test mode) for the extra avatars. */
export async function POST(request: Request): Promise<Response> {
  const ctx = await authorize(request)
  if (!ctx.ok) return ctx.response

  const origin = new URL(request.url).origin
  try {
    const session = await ctx.stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{
        quantity: 1,
        price_data: {
          currency: UNLOCK_PRICE.currency,
          unit_amount: UNLOCK_PRICE.unitAmount,
          product_data: { name: UNLOCK_PRICE.productName },
        },
      }],
      client_reference_id: ctx.userId,
      metadata: { user_id: ctx.userId },
      success_url: `${origin}/pick?${UNLOCK_QUERY_PARAM}={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pick?${UNLOCK_QUERY_PARAM}=${UNLOCK_CANCELLED}`,
    })
    if (!session.url) return apiError(502, 'Stripe returned no checkout URL')
    return json<CheckoutResponse>({ url: session.url })
  } catch (e) {
    return apiError(502, e instanceof Error ? e.message : 'Stripe error')
  }
}
