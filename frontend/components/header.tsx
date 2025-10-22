import Link from "next/link"
import { ConnectButton } from "@/components/connect-button"
import Image from "next/image"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="rounded-lg bg-white/95 px-3 py-2 shadow-sm">
            <Image src="/loose-logo.png" alt="LOOSE" width={160} height={50} className="h-8 w-auto" priority />
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground">
            Explore
          </Link>
          <Link
            href="/create"
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
          >
            Create Bet
          </Link>
          <Link
            href="/my-bets"
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
          >
            My Bets
          </Link>
          <Link
            href="/how-it-works"
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
          >
            How It Works
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <appkit-button />
        </div>
      </div>
    </header>
  )
}
