import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <Link
        href="/"
        className="mb-8 font-display text-3xl font-semibold tracking-tight text-foreground"
      >
        Lumina
      </Link>
      <div className="w-full max-w-md rounded-3xl bg-card p-8 ring-1 ring-black/5">
        {children}
      </div>
    </div>
  )
}
