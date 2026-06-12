import Link from "next/link"
import {
  Compass,
  Hammer,
  HeartHandshake,
  Infinity as InfinityIcon,
  Sparkles,
  Users,
} from "lucide-react"

import { FadeIn } from "@/components/marketing/fade-in"
import { Button } from "@/components/ui/button"

const pillars = [
  {
    icon: Compass,
    name: "Follow",
    description:
      "Start from what already pulls at you — a question, a problem, a craft. Lumina follows your curiosity instead of marching you through someone else's syllabus. That's true whether the learner is nine or forty-nine.",
  },
  {
    icon: Sparkles,
    name: "Weave",
    description:
      "Threads of curiosity get woven into real understanding. Math shows up inside the business you're pricing; history shows up inside the place you live. Connection is the curriculum.",
  },
  {
    icon: Hammer,
    name: "Build",
    description:
      "Understanding becomes something you can point at: a shipped project, a working budget, a quest completed. You don't graduate from Lumina — you build your way out into the world.",
  },
]

const audiences = [
  {
    icon: Users,
    name: "Families",
    description:
      "Parents who want learning at home to feel alive — child profiles, quests across subjects, and a coach in your corner for the hard parenting days.",
  },
  {
    icon: HeartHandshake,
    name: "Life-transitioners",
    description:
      "Leaving a job, starting a business, rebuilding after a big change. Lumina helps you learn what the next chapter requires — and actually ship it.",
  },
  {
    icon: InfinityIcon,
    name: "Lifelong learners",
    description:
      "You never stopped being curious. Lumina gives that curiosity structure, momentum, and a place where it compounds instead of scattering.",
  },
]

// First three slots fill from the alpha cohort post-launch.
const testimonialSlots = [
  { id: 1, quote: null, attribution: null },
  { id: 2, quote: null, attribution: null },
  { id: 3, quote: null, attribution: null },
] as const

export default function LandingPage() {
  return (
    <div>
      {/* Hero — speaks to adults and parents-of-kids simultaneously */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Learning that follows the learner.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Lumina is one place where your own growth and your family&apos;s
              learning live together — coaching for the life you&apos;re
              building, quests for the kids you&apos;re raising, and a path
              from curiosity to something real.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link href="/signup">Start learning</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="rounded-full px-7"
              >
                <Link href="/manifesto">Read the manifesto</Link>
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Three pillars */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <FadeIn key={pillar.name} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-card p-8 ring-1 ring-black/5">
                <pillar.icon className="size-8 text-primary" />
                <h2 className="mt-5 font-display text-2xl font-semibold">
                  {pillar.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Builder's Path — adult applications up front */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <div className="rounded-3xl bg-brand-forest p-10 text-white sm:p-14">
            <p className="text-sm font-medium uppercase tracking-widest text-white/70">
              The Builder&apos;s Path
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
              Stop collecting knowledge. Start shipping with it.
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-white/80">
              The Builder&apos;s Path turns learning into output. Launch the
              small business you keep talking about. Ship the thing you keep
              sketching. Trade job-mentality for maker-mentality. And for
              kids, the same engine powers quests — projects sized to their
              world, with the same destination: something real at the end.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="mt-8 rounded-full px-7"
            >
              <Link href="/signup">Walk the path</Link>
            </Button>
          </div>
        </FadeIn>
      </section>

      {/* Who Lumina serves */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">
          Who Lumina serves
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {audiences.map((audience) => (
            <div
              key={audience.name}
              className="rounded-2xl bg-card p-8 ring-1 ring-black/5"
            >
              <audience.icon className="size-7 text-brand-forest" />
              <h3 className="mt-4 font-display text-xl font-semibold">
                {audience.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials — structure in place, slots fill from the alpha cohort */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">
          From the first cohort
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonialSlots.map((slot) => (
            <figure
              key={slot.id}
              className="flex h-full flex-col justify-between rounded-2xl bg-secondary/60 p-8 ring-1 ring-black/5"
            >
              <blockquote className="text-sm italic text-muted-foreground">
                {slot.quote ?? "This space is reserved for an alpha member."}
              </blockquote>
              <figcaption className="mt-6 text-sm font-medium text-brand-ink-subtle">
                {slot.attribution ?? "Coming soon"}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto mt-24 max-w-6xl px-4 text-center sm:px-6">
        <FadeIn>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Begin where you are.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            One subscription, the whole household. $49/month or $490/year.
          </p>
          <Button asChild size="lg" className="mt-8 rounded-full px-8">
            <Link href="/pricing">See pricing</Link>
          </Button>
        </FadeIn>
      </section>
    </div>
  )
}
