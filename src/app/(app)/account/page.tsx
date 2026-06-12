import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { CreditCard } from "lucide-react"

import { SignOutButton } from "@/components/app/sign-out-button"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"

export const metadata: Metadata = {
  title: "Account",
}

const statusLabels: Record<string, string> = {
  none: "No subscription",
  trialing: "Trial",
  active: "Active",
  past_due: "Past due",
  canceled: "Canceled",
}

export default async function AccountPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await supabase
    .from("users")
    .select("full_name, email, subscription_status, created_at")
    .eq("id", user.id)
    .single()

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-3xl font-semibold">Account</h1>

      <div className="mt-8 space-y-6">
        <section className="rounded-2xl bg-card p-6 ring-1 ring-black/5">
          <h2 className="font-display text-lg font-semibold">Profile</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Name</dt>
              <dd>{profile?.full_name ?? "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Email</dt>
              <dd>{profile?.email ?? user.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Member since</dt>
              <dd>
                {profile?.created_at
                  ? new Date(profile.created_at).toLocaleDateString()
                  : "—"}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl bg-card p-6 ring-1 ring-black/5">
          <h2 className="font-display text-lg font-semibold">Billing</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Subscription:{" "}
            <span className="font-medium text-foreground">
              {statusLabels[profile?.subscription_status ?? "none"]}
            </span>
          </p>
          <Button asChild variant="outline" className="mt-4 rounded-md">
            <Link href="/account/billing">
              <CreditCard className="size-4" />
              Manage billing
            </Link>
          </Button>
        </section>

        <section className="rounded-2xl bg-card p-6 ring-1 ring-black/5">
          <h2 className="font-display text-lg font-semibold">Session</h2>
          <SignOutButton className="mt-3" />
        </section>
      </div>
    </div>
  )
}
