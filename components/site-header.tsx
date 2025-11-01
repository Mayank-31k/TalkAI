"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"

export function SiteHeader() {
  const { user, loading, supabase } = useAuth()
  const router = useRouter()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const getInitials = (email: string) => {
    return email.substring(0, 2).toUpperCase()
  }

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <Logo className="shrink-0" />
          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm md:flex">
            {[
              { label: "Home", href: "/" },
              { label: "Features", href: "/features" },
              { label: "How it works", href: "/how-it-works" },
              { label: "Templates", href: "/templates" },
              { label: "Pricing", href: "/#pricing" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[#1b1b1b]/80 hover:text-[#1b1b1b] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            
            {!loading && (
              <>
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user.user_metadata?.avatar_url} alt={user.email || ''} />
                          <AvatarFallback>{getInitials(user.email || 'U')}</AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                          <p className="text-sm font-medium leading-none">{user.user_metadata?.full_name || 'User'}</p>
                          <p className="text-xs leading-none text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/generate">Generate Video</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard">Dashboard</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/profile">Profile Settings</Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleSignOut}>
                        Sign out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <>
                    <Link href="/login">
                      <Button variant="ghost" size="sm">
                        Sign in
                      </Button>
                    </Link>
                    <Link
                      href="/signup"
                      className="inline-flex items-center gap-2 text-sm font-semibold"
                      style={{ color: "#8A4DFF" }}
                    >
                      Start free
                      <span aria-hidden>→</span>
                    </Link>
                  </>
                )}
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}

function Logo({ className }: { className?: string }) {
  return (
    <Link href="#" className={cn("flex items-center gap-2", className)}>
      <span className="text-2xl font-extrabold tracking-tight" style={{ color: "#1b1b1b" }}>
        {"talk"}
        <span style={{ color: "#FF4D8D" }}>{"ai"}</span>
      </span>
      <span
        aria-hidden
        className="inline-block h-3 w-3 rounded-full"
        style={{
          background: "linear-gradient(135deg, #FF4D8D 0%, #8A4DFF 100%)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
        }}
      />
      <span className="sr-only">talkai</span>
    </Link>
  )
}
