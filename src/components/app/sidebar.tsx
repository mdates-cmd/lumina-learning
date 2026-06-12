"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  HeartHandshake,
  Landmark,
  Map,
  MessageCircle,
  Settings,
  Users,
} from "lucide-react"

import { SignOutButton } from "@/components/app/sign-out-button"
import { cn } from "@/lib/utils"

const coachingTracks = [
  { label: "Life", icon: MessageCircle },
  { label: "Couples", icon: HeartHandshake },
  { label: "Finance", icon: Landmark },
]

export function AppSidebar({ userName }: { userName: string }) {
  const pathname = usePathname()

  const linkClass = (href: string) =>
    cn(
      "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
      pathname === href
        ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
        : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
    )

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-sidebar ring-1 ring-black/5">
      <div className="px-5 py-6">
        <Link href="/dashboard" className="font-display text-xl font-semibold">
          Lumina
        </Link>
        <p className="mt-1 truncate text-xs text-muted-foreground">
          {userName}
        </p>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        <div>
          <Link href="/dashboard" className={linkClass("/dashboard")}>
            <Home className="size-4" />
            Home
          </Link>
        </div>

        <div>
          <p className="px-3 pb-1.5 text-xs font-medium uppercase tracking-wider text-brand-ink-subtle">
            Coaching
          </p>
          {coachingTracks.map((track) => (
            <span
              key={track.label}
              aria-disabled
              title="Coming in Phase B"
              className="flex cursor-not-allowed items-center gap-2.5 rounded-md px-3 py-2 text-sm text-brand-ink-subtle"
            >
              <track.icon className="size-4" />
              {track.label}
              <span className="ml-auto rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium">
                Soon
              </span>
            </span>
          ))}
        </div>

        <div>
          <p className="px-3 pb-1.5 text-xs font-medium uppercase tracking-wider text-brand-ink-subtle">
            Family
          </p>
          <span className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-brand-ink-subtle">
            <Users className="size-4" />
            No profiles yet
          </span>
        </div>

        <div>
          <Link href="/atlas" className={linkClass("/atlas")}>
            <Map className="size-4" />
            Atlas
          </Link>
          <Link href="/account" className={linkClass("/account")}>
            <Settings className="size-4" />
            Account
          </Link>
        </div>
      </nav>

      <div className="border-t border-black/5 p-3">
        <SignOutButton className="w-full" />
      </div>
    </aside>
  )
}
