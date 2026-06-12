import { NextResponse } from "next/server"
import type Stripe from "stripe"

import { getStripe } from "@/lib/stripe"
import { createAdminClient } from "@/lib/supabase/admin"
import type { SubscriptionStatus } from "@/lib/db-types"

function mapStripeStatus(status: Stripe.Subscription.Status): SubscriptionStatus {
  switch (status) {
    case "active":
      return "active"
    case "trialing":
      return "trialing"
    case "past_due":
      return "past_due"
    default:
      // canceled, unpaid, incomplete, incomplete_expired, paused
      return "canceled"
  }
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  const signature = request.headers.get("stripe-signature")
  if (!secret || !signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 })
  }

  const stripe = getStripe()
  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(
      await request.text(),
      signature,
      secret
    )
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  const supabase = createAdminClient()

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object
      const userId = session.client_reference_id
      const customerId =
        typeof session.customer === "string"
          ? session.customer
          : session.customer?.id
      if (!userId || !customerId) break

      let status: SubscriptionStatus = "active"
      if (typeof session.subscription === "string") {
        const subscription = await stripe.subscriptions.retrieve(
          session.subscription
        )
        status = mapStripeStatus(subscription.status)
      }

      await supabase
        .from("users")
        .update({ stripe_customer_id: customerId, subscription_status: status })
        .eq("id", userId)
      break
    }

    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const subscription = event.data.object
      const customerId =
        typeof subscription.customer === "string"
          ? subscription.customer
          : subscription.customer.id
      const status =
        event.type === "customer.subscription.deleted"
          ? "canceled"
          : mapStripeStatus(subscription.status)

      await supabase
        .from("users")
        .update({ subscription_status: status })
        .eq("stripe_customer_id", customerId)
      break
    }
  }

  return NextResponse.json({ received: true })
}
