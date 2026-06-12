"use client"

import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SignOutButton({ className }: { className?: string }) {
  const router = useRouter()

  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/login")
    router.refresh()
  }

  return (
    <Button
      variant="ghost"
      onClick={signOut}
      className={cn("justify-start gap-2 rounded-md", className)}
    >
      <LogOut className="size-4" />
      Sign out
    </Button>
  )
}
