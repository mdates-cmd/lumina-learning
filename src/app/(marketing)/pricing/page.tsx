import type { Metadata } from "next"
import { Check } from "lucide-react"

import { SubscribeButton } from "@/components/marketing/subscribe-button"

export const metadata: Metadata = {
  title: "Pricing",
}

const includedFeatures = [
  "Every coaching track as it launches (life, couples, finance)",
  "Family profiles and kid quests",
  "The Builder's Path",
  "Problem Atlas access",
  "One subscription for the whole household",
]

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">
          One plan. The whole household.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Everything Lumina offers, for every member of your family. Pick the
          rhythm that suits you.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-card p-8 ring-1 ring-black/5">
          <h2 className="font-display text-xl font-semibold">Monthly</h2>
          <p className="mt-4">
            <span className="font-display text-5xl font-semibold">$49</span>
            <span className="text-muted-foreground">/month</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Month to month, cancel anytime.
          </p>
          <div className="mt-8">
            <SubscribeButton plan="monthly">Subscribe monthly</SubscribeButton>
          </div>
        </div>

        <div className="relative rounded-3xl bg-card p-8 ring-2 ring-primary">
          <span className="absolute -top-3 right-8 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
            Two months free
          </span>
          <h2 className="font-display text-xl font-semibold">Annual</h2>
          <p className="mt-4">
            <span className="font-display text-5xl font-semibold">$490</span>
            <span className="text-muted-foreground">/year</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            A year of momentum, twelve for the price of ten.
          </p>
          <div className="mt-8">
            <SubscribeButton plan="annual">Subscribe annually</SubscribeButton>
          </div>
        </div>
      </div>

      <div className="mt-12 rounded-2xl bg-secondary/60 p-8 ring-1 ring-black/5">
        <h3 className="font-display text-lg font-semibold">
          Both plans include
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {includedFeatures.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-brand-forest" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
