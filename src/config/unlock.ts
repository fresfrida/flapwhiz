/** The one price for the extra avatars. The server reads it from here, never from the request. */
export const UNLOCK_PRICE = {
  currency: 'sgd',
  unitAmount: 200,
  productName: 'PlayWhiz extra avatars',
} as const

/** Query param used on the way back from Stripe Checkout. */
export const UNLOCK_QUERY_PARAM = 'unlock'
export const UNLOCK_CANCELLED = 'cancelled'
