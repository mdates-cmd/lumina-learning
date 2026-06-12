import { NextResponse } from "next/server"

import { getStripe, STRIPE_PRICES, type SubscriptionPlan } from "@/lib/stripe"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 })
  }

  let plan: SubscriptionPlan
  try {
    const body = (await request.json()) as { plan?: string }
    if (body.plan !== "monthly" && body.plan !== "annual") {
      return NextResponse.json({ error: "Unknown plan" }, { status: 400 })
    }
    plan = body.plan
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const priceId = STRIPE_PRICES[plan]()
  if (!priceId) {
    return NextResponse.json(
      { error: "Stripe prices are not configured" },
      { status: 500 }
    )
  }

  const stripe = getStripe()
  const origin = new URL(request.url).origin

  // Reuse the Stripe customer if this user already has one.
  const { data: profile } = await supabase
    .from("users")
    .select("stripe_customer_id, email")
    .eq("id", user.id)
    .single()

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    client_reference_id: user.id,
    ...(profile?.stripe_customer_id
      ? { customer: profile.stripe_customer_id }
      : { customer_email: profile?.email ?? user.email }),
    success_url: `${origin}/account/billing?checkout=success`,
    cancel_url: `${origin}/pricing?checkout=canceled`,
  })

  return NextResponse.json({ url: session.url })
}
