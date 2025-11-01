import Link from "next/link"

export function SiteFooter() {
  return (
    <footer
      className="border-t"
      aria-label="Site footer"
      style={{
        background:
          "radial-gradient(800px 300px at 20% -20%, rgba(138,77,255,0.08), transparent 60%), radial-gradient(800px 300px at 80% -20%, rgba(255,77,141,0.08), transparent 60%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-extrabold tracking-tight">talkai</span>
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: "linear-gradient(135deg, #8A4DFF 0%, #FF4D8D 100%)" }}
              aria-hidden="true"
            />
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <Link href="/features" className="hover:text-foreground">
              Features
            </Link>
            <Link href="/how-it-works" className="hover:text-foreground">
              How it works
            </Link>
            <Link href="/templates" className="hover:text-foreground">
              Templates
            </Link>
            <Link href="/#pricing" className="hover:text-foreground">
              Pricing
            </Link>
            <Link href="#" className="hover:text-foreground">
              Status
            </Link>
            <Link href="#" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Terms
            </Link>
          </nav>
        </div>
        <div className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} talkai. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
