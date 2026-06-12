import type { Metadata } from "next"
import { Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Home",
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-semibold">
        Welcome to Lumina
      </h1>
      <p className="mt-2 text-muted-foreground">
        Your home for everything you and your family are learning.
      </p>

      <div className="mt-10 flex flex-col items-center rounded-3xl bg-card px-8 py-16 text-center ring-1 ring-black/5">
        <Sparkles className="size-10 text-primary" />
        <h2 className="mt-6 font-display text-2xl font-semibold">
          Let&apos;s find your starting point
        </h2>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          Onboarding is a short conversation about where you are and what
          you&apos;re drawn to. It opens with the next release — you&apos;ll
          be the first to know.
        </p>
        <Button className="mt-8 rounded-full px-7" disabled>
          Continue your onboarding
        </Button>
        <p className="mt-2 text-xs text-brand-ink-subtle">Coming soon</p>
      </div>
    </div>
  )
}
