"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export function SubscribeButton({
  plan,
  children,
}: {
  plan: "monthly" | "annual"
  children: React.ReactNode
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function subscribe() {
    setLoading(true)
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      })
      if (res.status === 401) {
        router.push(`/signup?next=/pricing`)
        return
      }
      const data = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Could not start checkout")
      }
      window.location.assign(data.url)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Checkout failed")
      setLoading(false)
    }
  }

  return (
    <Button
      size="lg"
      className="w-full rounded-full"
      onClick={subscribe}
      disabled={loading}
    >
      {loading ? "Redirecting…" : children}
    </Button>
  )
}
