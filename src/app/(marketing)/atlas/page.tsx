import type { Metadata } from "next"
import { Map } from "lucide-react"

export const metadata: Metadata = {
  title: "Problem Atlas",
}

// Phase A: shell only. Entries are seeded in Phase B from the published rows
// of the `problem_atlas` table.
export default function AtlasPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-primary">
        Problem Atlas
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
        A map of problems worth learning your way through
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        The Atlas is Lumina&apos;s public library of real problems — from
        pricing your first product to understanding the river behind your
        house — each one a door into the learning it takes to solve it.
      </p>

      <div className="mt-16 flex flex-col items-center rounded-3xl bg-card px-8 py-20 text-center ring-1 ring-black/5">
        <Map className="size-10 text-brand-ink-subtle" />
        <h2 className="mt-6 font-display text-2xl font-semibold">
          The first entries are being charted
        </h2>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          The Atlas opens with the first cohort. Check back soon — or join now
          and help decide which problems get mapped first.
        </p>
      </div>
    </div>
  )
}
