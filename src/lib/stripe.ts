import Stripe from "stripe"

// Lazy singleton so the module can be imported at build time without env vars.
let stripe: Stripe | null = null

export function getStripe(): Stripe {
  if (!stripe) {
    const key = process.env.STRIPE_SECRET_KEY
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not set")
    }
    stripe = new Stripe(key)
  }
  return stripe
}

export const STRIPE_PRICES = {
  monthly: () => process.env.STRIPE_PRICE_ID_MONTHLY,
  annual: () => process.env.STRIPE_PRICE_ID_ANNUAL,
} as const

export type SubscriptionPlan = keyof typeof STRIPE_PRICES
