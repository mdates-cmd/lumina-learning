import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service",
}

// Placeholder required for Stripe. Real copy is lawyer-reviewed before public
// launch — Marlena gates.
export default function TermsPage() {
  return (
    <div className="mx-auto max-w-prose px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold">Terms of Service</h1>
      <p className="mt-6 text-muted-foreground">
        This is placeholder text. Lumina&apos;s full terms of service will be
        published before public launch. Subscriptions are billed through
        Stripe and can be canceled anytime from your account.
      </p>
      <p className="mt-4 text-muted-foreground">
        Questions in the meantime:{" "}
        <a href="mailto:marlenadates@gmail.com" className="underline">
          marlenadates@gmail.com
        </a>
        .
      </p>
    </div>
  )
}
