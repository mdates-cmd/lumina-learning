import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-muted/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg font-semibold">Lumina</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Learning that follows the learner — for families,
            life-transitioners, and lifelong learners.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/manifesto" className="hover:text-foreground">
                Manifesto
              </Link>
            </li>
            <li>
              <Link href="/atlas" className="hover:text-foreground">
                Problem Atlas
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-foreground">
                Pricing
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <a
                href="mailto:marlenadates@gmail.com"
                className="hover:text-foreground"
              >
                marlenadates@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-black/5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Lumina. All rights reserved.
      </div>
    </footer>
  )
}
