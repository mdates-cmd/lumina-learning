import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

export const metadata: Metadata = {
  title: "Billing",
}

const statusCopy: Record<string, { label: string; detail: string }> = {
  none: {
    label: "No subscription",
    detail: "You don't have an active plan yet. Pick one to unlock Lumina.",
  },
  trialing: {
    label: "Trial",
    detail: "Your trial is active. You'll be billed when it ends.",
  },
  active: {
    label: "Active",
    detail: "Your subscription is active. Thank you for being here.",
  },
  past_due: {
    label: "Past due",
    detail:
      "Your last payment didn't go through. Update your payment method to keep access.",
  },
  canceled: {
    label: "Canceled",
    detail: "Your subscription has ended. Resubscribe anytime.",
  },
}

export default async function BillingPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await supabase
    .from("users")
    .select("subscription_status")
    .eq("id", user.id)
    .single()

  const status = statusCopy[profile?.subscription_status ?? "none"]
  const hasSubscription =
    profile?.subscription_status === "active" ||
    profile?.subscription_status === "trialing" ||
    profile?.subscription_status === "past_due"

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-3xl font-semibold">Billing</h1>

      <div className="mt-8 rounded-2xl bg-card p-6 ring-1 ring-black/5">
        <p className="text-sm text-muted-foreground">Subscription status</p>
        <p className="mt-1 font-display text-2xl font-semibold">
          {status.label}
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{status.detail}</p>

        {!hasSubscription && (
          <Button asChild className="mt-6 rounded-full px-6">
            <Link href="/pricing">Choose a plan</Link>
          </Button>
        )}
      </div>

      <p className="mt-6 text-xs text-brand-ink-subtle">
        Self-serve plan changes and invoices (Stripe customer portal) arrive in
        a later phase. Need help now? Email{" "}
        <a href="mailto:marlenadates@gmail.com" className="underline">
          marlenadates@gmail.com
        </a>
        .
      </p>
    </div>
  )
}
