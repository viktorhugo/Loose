import { Header } from "@/components/header"
import { BetCard } from "@/components/bet-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

// Mock data for demonstration
const activeBets = [
  {
    id: "1",
    title: "Real Madrid vs Barcelona",
    description: "Real Madrid to win",
    category: "Sports",
    amount: "250",
    odds: "1.5x",
    closeTime: "2025-01-25T20:00:00",
    participants: 12,
    poolSize: "3,450",
  },
  {
    id: "2",
    title: "Bitcoin Price Prediction",
    description: "BTC will reach $100k by end of Q1 2025",
    category: "Crypto",
    amount: "100",
    odds: "2.3x",
    closeTime: "2025-03-31T23:59:00",
    participants: 28,
    poolSize: "5,680",
  },
  {
    id: "3",
    title: "Lakers vs Warriors",
    description: "Lakers to win by 10+ points",
    category: "Sports",
    amount: "75",
    odds: "1.8x",
    closeTime: "2025-01-23T19:30:00",
    participants: 8,
    poolSize: "1,200",
  },
  {
    id: "4",
    title: "Oscars 2025 Best Picture",
    description: "Oppenheimer to win Best Picture",
    category: "Entertainment",
    amount: "50",
    odds: "1.4x",
    closeTime: "2025-03-10T20:00:00",
    participants: 15,
    poolSize: "2,100",
  },
  {
    id: "5",
    title: "Ethereum Price Target",
    description: "ETH to reach $5,000 by March 2025",
    category: "Crypto",
    amount: "150",
    odds: "2.1x",
    closeTime: "2025-03-31T23:59:00",
    participants: 22,
    poolSize: "4,320",
  },
  {
    id: "6",
    title: "Super Bowl 2025",
    description: "Kansas City Chiefs to win",
    category: "Sports",
    amount: "200",
    odds: "1.6x",
    closeTime: "2025-02-09T18:30:00",
    participants: 35,
    poolSize: "8,750",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative overflow-hidden border-b border-border/40">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-transparent" />
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />

        <div className="container relative mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
              </span>
              Built on CELO • Ultra-Low Fees • Instant Settlement
            </div>

            {/* Main heading */}
            <h1 className="mb-6 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-5xl font-bold tracking-tight text-transparent text-balance md:text-7xl">
              Peer-to-Peer Betting
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Without Limits
              </span>
            </h1>

            {/* Description */}
            <p className="mb-10 text-lg text-muted-foreground text-pretty md:text-xl">
              Create custom bets, join prediction markets, or bet on sports. Transparent, fair, and powered by
              blockchain technology with only 2% fees.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/25">
                <Link href="/create">Create Your Bet</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base font-semibold bg-transparent">
                <Link href="#explore">Explore Markets</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
              <div className="rounded-2xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold text-primary">$2.4M+</div>
                <div className="mt-1 text-sm text-muted-foreground">Total Volume</div>
              </div>
              <div className="rounded-2xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold text-accent">1,247</div>
                <div className="mt-1 text-sm text-muted-foreground">Active Bets</div>
              </div>
              <div className="rounded-2xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold text-primary">8,432</div>
                <div className="mt-1 text-sm text-muted-foreground">Users</div>
              </div>
              <div className="rounded-2xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold text-accent">2%</div>
                <div className="mt-1 text-sm text-muted-foreground">Platform Fee</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="explore" className="container mx-auto px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-4xl font-bold">Trending Bets</h2>
          <p className="text-lg text-muted-foreground">Join thousands of users betting on what matters to them</p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <div className="mb-8 flex justify-center">
            <TabsList className="inline-flex h-12 gap-1 rounded-xl bg-muted/50 p-1">
              <TabsTrigger value="all" className="rounded-lg px-6 text-sm font-medium">
                All Bets
              </TabsTrigger>
              <TabsTrigger value="sports" className="rounded-lg px-6 text-sm font-medium">
                Sports
              </TabsTrigger>
              <TabsTrigger value="crypto" className="rounded-lg px-6 text-sm font-medium">
                Crypto
              </TabsTrigger>
              <TabsTrigger value="entertainment" className="rounded-lg px-6 text-sm font-medium">
                Entertainment
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeBets.map((bet) => (
                <BetCard key={bet.id} bet={bet} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sports" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeBets
                .filter((bet) => bet.category === "Sports")
                .map((bet) => (
                  <BetCard key={bet.id} bet={bet} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="crypto" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeBets
                .filter((bet) => bet.category === "Crypto")
                .map((bet) => (
                  <BetCard key={bet.id} bet={bet} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="entertainment" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeBets
                .filter((bet) => bet.category === "Entertainment")
                .map((bet) => (
                  <BetCard key={bet.id} bet={bet} />
                ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-10 text-center">
          <Button asChild size="lg" variant="outline" className="font-semibold bg-transparent">
            <Link href="#explore">View All Bets</Link>
          </Button>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border/40 bg-gradient-to-b from-muted/30 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm font-medium">
              Why LOOSE?
            </Badge>
            <h2 className="mb-4 text-4xl font-bold">Built for the Future of Betting</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Experience the power of decentralized betting with transparency, fairness, and control in your hands
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card p-8 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-bold">Ultra-Low Fees</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Only 2% protocol fee compared to 15-30% on traditional platforms. Keep more of your winnings.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card p-8 transition-all hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-accent/5 blur-2xl transition-all group-hover:bg-accent/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-bold">Fully Transparent</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Open-source smart contracts on CELO. Every transaction is verifiable and auditable on-chain.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card p-8 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-bold">Instant Settlement</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Smart contracts automatically settle bets when conditions are met. No waiting for payouts.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card p-8 transition-all hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-accent/5 blur-2xl transition-all group-hover:bg-accent/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-bold">Global Access</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Accessible worldwide from any device. No geographic restrictions or complex KYC requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="relative overflow-hidden rounded-3xl border border-border/40 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 p-12 text-center md:p-16">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative">
            <h2 className="mb-4 text-4xl font-bold md:text-5xl">Ready to Start Betting?</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join thousands of users already betting on LOOSE. Create your first bet in minutes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/25">
                <Link href="/create">Create Your First Bet</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base font-semibold bg-transparent">
                <Link href="/how-it-works">Learn How It Works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
