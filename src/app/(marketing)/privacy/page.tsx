import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
}

// Placeholder required for Stripe. Real copy is lawyer-reviewed before public
// launch — Marlena gates.
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-prose px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold">Privacy Policy</h1>
      <p className="mt-6 text-muted-foreground">
        This is placeholder text. Lumina&apos;s full privacy policy will be
        published before public launch. In short: your data belongs to you,
        we collect only what the product needs to work, and we never sell it.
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
