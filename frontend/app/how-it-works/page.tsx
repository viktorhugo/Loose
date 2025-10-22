import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Link from "next/link"

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance md:text-5xl">How LOOSE Works</h1>
            <p className="text-lg text-muted-foreground text-pretty md:text-xl">
              A transparent, decentralized betting platform built on CELO blockchain. No middlemen, just smart
              contracts.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold">Get Started in 3 Simple Steps</h2>
          <p className="text-muted-foreground">Start betting in minutes with just a wallet</p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-2xl font-bold text-primary-foreground">
                1
              </div>
              <CardTitle>Connect Your Wallet</CardTitle>
              <CardDescription>Use any CELO-compatible wallet like MetaMask, Valora, or WalletConnect</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>No registration required</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Instant connection</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Your keys, your funds</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-2xl font-bold text-primary-foreground">
                2
              </div>
              <CardTitle>Choose or Create a Bet</CardTitle>
              <CardDescription>Browse existing bets or create your own custom prediction market</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Sports, crypto, entertainment & more</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Set your own odds</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Transparent pool distribution</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-2xl font-bold text-primary-foreground">
                3
              </div>
              <CardTitle>Place Your Bet</CardTitle>
              <CardDescription>Confirm the transaction and your bet is secured on the blockchain</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Automatic settlement via smart contract</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Instant payouts to winners</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Only 2% protocol fee</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/create">Create Your First Bet</Link>
          </Button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <div className="mb-12 text-center">
              <h2 className="mb-3 text-3xl font-bold">Frequently Asked Questions</h2>
              <p className="text-muted-foreground">Everything you need to know about LOOSE</p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What is LOOSE?</AccordionTrigger>
                <AccordionContent>
                  LOOSE is a decentralized peer-to-peer betting platform built on the CELO blockchain. It allows users
                  to create and participate in prediction markets with transparent, automated settlement through smart
                  contracts. Unlike traditional betting platforms, LOOSE charges only a 2% protocol fee and has no
                  middlemen controlling your funds.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>How are bets resolved?</AccordionTrigger>
                <AccordionContent>
                  Bets are resolved using decentralized oracles like Chainlink, which provide verified real-world data
                  to smart contracts. Once the event outcome is confirmed, the smart contract automatically distributes
                  winnings to the correct participants. There's a 24-hour dispute period where the community can
                  challenge incorrect resolutions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>What are the fees?</AccordionTrigger>
                <AccordionContent>
                  LOOSE charges a flat 2% protocol fee on all bets. This is significantly lower than traditional betting
                  platforms which typically charge 15-30%. Additionally, you'll pay minimal gas fees on the CELO network
                  (typically less than $0.01 per transaction). There are no hidden fees or withdrawal charges.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>Is my money safe?</AccordionTrigger>
                <AccordionContent>
                  Yes. All funds are held in audited smart contracts on the CELO blockchain. The platform never has
                  custody of your funds - they're locked in the smart contract until the bet is resolved. The code is
                  open-source and has been audited by leading security firms. You maintain full control of your wallet
                  and can verify all transactions on the blockchain.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger>What cryptocurrencies can I use?</AccordionTrigger>
                <AccordionContent>
                  LOOSE primarily uses CELO stablecoins (cUSD, cEUR) for betting, which maintain a stable value pegged
                  to fiat currencies. This means your bets won't be affected by crypto price volatility. You can also
                  use native CELO tokens. We chose CELO for its low transaction fees, fast confirmation times, and
                  mobile-first approach.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger>Can I create my own bets?</AccordionTrigger>
                <AccordionContent>
                  Anyone can create custom prediction markets on LOOSE. You set the terms, odds, closing time, and
                  resolution criteria. You'll need to provide initial liquidity by placing the first bet. Other users
                  can then join your market. This makes LOOSE perfect for niche predictions that aren't available on
                  traditional platforms.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7">
                <AccordionTrigger>What happens if there's a dispute?</AccordionTrigger>
                <AccordionContent>
                  After a bet is resolved, there's a 24-hour dispute period. If you believe the resolution is incorrect,
                  you can submit a dispute with evidence. The case is then reviewed by the community governance system.
                  Token holders vote on the correct outcome, and the majority decision is final. This ensures fair
                  resolution even in edge cases.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8">
                <AccordionTrigger>Do I need to verify my identity?</AccordionTrigger>
                <AccordionContent>
                  No. LOOSE is fully decentralized and doesn't require KYC (Know Your Customer) verification. You only
                  need a compatible wallet to start betting. However, please ensure you comply with your local laws and
                  regulations regarding online betting and cryptocurrency use.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center md:p-12">
          <h2 className="mb-4 text-3xl font-bold">Ready to Start Betting?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join thousands of users betting on sports, crypto, and custom events with ultra-low fees.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/">Explore Bets</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/create">Create a Bet</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
