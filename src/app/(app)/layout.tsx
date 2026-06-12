import { redirect } from "next/navigation"

import { AppSidebar } from "@/components/app/sidebar"
import { createClient } from "@/lib/supabase/server"

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: profile } = await supabase
    .from("users")
    .select("full_name, email")
    .eq("id", user.id)
    .single()

  return (
    <div className="flex min-h-screen">
      <AppSidebar userName={profile?.full_name ?? profile?.email ?? "You"} />
      <main className="flex-1 px-6 py-10 sm:px-10">{children}</main>
    </div>
  )
}
