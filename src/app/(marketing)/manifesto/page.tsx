import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Manifesto",
}

// Placeholder structure — Marlena writes the real text. Layout contract:
// long-form readable column, section headers, drop caps on each section's
// first paragraph, one or two pull-quotes.
const sections = [
  {
    heading: "Learning broke its promise",
    paragraphs: [
      "Placeholder. This section names the problem: schooling that optimizes for compliance over curiosity, adult learning that never leaves the bookmark folder, and families navigating both at once with no shared ground.",
      "Placeholder. A second paragraph grounding the problem in lived experience rather than statistics.",
    ],
  },
  {
    heading: "Curiosity is the engine",
    paragraphs: [
      "Placeholder. This section makes the positive case: people learn what they care about, and the job of a platform is to follow that care, weave it into understanding, and aim it at something real.",
      "Placeholder. How Follow, Weave, Build work as one motion rather than three features.",
    ],
    pullQuote:
      "You don't graduate from Lumina — you build your way out into the world.",
  },
  {
    heading: "Families learn as one household",
    paragraphs: [
      "Placeholder. Why one platform serves the parent rebuilding a career and the kid chasing a question about volcanoes — and why those two journeys belong under one roof.",
    ],
  },
  {
    heading: "What we refuse",
    paragraphs: [
      "Placeholder. Commitments: privacy over data harvesting, depth over streaks, building over bingeing. The boundaries that keep Lumina worth trusting.",
    ],
    pullQuote: "Depth over streaks. Building over bingeing.",
  },
]

export default function ManifestoPage() {
  return (
    <article className="mx-auto max-w-prose px-4 py-16 sm:px-6">
      <header className="mb-12">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Manifesto
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Why Lumina exists
        </h1>
      </header>

      {sections.map((section) => (
        <section key={section.heading} className="prose-dropcap mt-12">
          <h2 className="font-display text-2xl font-semibold">
            {section.heading}
          </h2>
          {section.paragraphs.map((text, i) => (
            <p
              key={i}
              className="mt-5 leading-relaxed text-muted-foreground"
            >
              {text}
            </p>
          ))}
          {section.pullQuote && (
            <blockquote className="my-8 border-l-2 border-primary pl-6 font-display text-xl italic leading-relaxed text-foreground">
              {section.pullQuote}
            </blockquote>
          )}
        </section>
      ))}
    </article>
  )
}
