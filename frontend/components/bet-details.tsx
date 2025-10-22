"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface BetDetailsProps {
  betId: string
}

export function BetDetails({ betId }: BetDetailsProps) {
  const [betAmount, setBetAmount] = useState("")
  const [isJoining, setIsJoining] = useState(false)

  // Mock data - in real app, fetch based on betId
  const bet = {
    id: betId,
    title: "Real Madrid vs Barcelona",
    description: "Real Madrid to win the match. Bet will be resolved based on official match results from UEFA.",
    category: "Sports",
    status: "Active",
    creator: "0x1234...5678",
    createdAt: "2025-01-20T10:00:00",
    closeTime: "2025-01-25T20:00:00",
    resolveTime: "2025-01-25T23:00:00",
    poolSize: "3,450",
    participants: 12,
    odds: "1.5x",
    yesPool: "2,300",
    noPool: "1,150",
  }

  const handleJoinBet = async () => {
    setIsJoining(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsJoining(false)
  }

  const yesPercentage =
    (Number.parseFloat(bet.yesPool.replace(",", "")) / Number.parseFloat(bet.poolSize.replace(",", ""))) * 100
  const noPercentage = 100 - yesPercentage

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge variant="secondary">{bet.category}</Badge>
            <Badge className="bg-success text-success-foreground">{bet.status}</Badge>
          </div>
          <h1 className="mb-3 text-3xl font-bold text-balance md:text-4xl">{bet.title}</h1>
          <p className="text-lg text-muted-foreground text-pretty">{bet.description}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Pool Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Pool Distribution</CardTitle>
                <CardDescription>Current distribution of bets between Yes and No</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Yes (Real Madrid Wins)</span>
                    <span className="text-muted-foreground">
                      ${bet.yesPool} ({yesPercentage.toFixed(1)}%)
                    </span>
                  </div>
                  <Progress value={yesPercentage} className="h-3" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">No (Real Madrid Loses/Draws)</span>
                    <span className="text-muted-foreground">
                      ${bet.noPool} ({noPercentage.toFixed(1)}%)
                    </span>
                  </div>
                  <Progress value={noPercentage} className="h-3" />
                </div>

                <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted/50 p-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Pool</p>
                    <p className="text-2xl font-bold">${bet.poolSize}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Participants</p>
                    <p className="text-2xl font-bold">{bet.participants}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bet Information */}
            <Card>
              <CardHeader>
                <CardTitle>Bet Information</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="details">
                  <TabsList className="w-full">
                    <TabsTrigger value="details" className="flex-1">
                      Details
                    </TabsTrigger>
                    <TabsTrigger value="participants" className="flex-1">
                      Participants
                    </TabsTrigger>
                    <TabsTrigger value="rules" className="flex-1">
                      Rules
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="details" className="space-y-4 pt-4">
                    <div className="grid gap-3">
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-sm text-muted-foreground">Creator</span>
                        <span className="font-mono text-sm font-medium">{bet.creator}</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-sm text-muted-foreground">Created</span>
                        <span className="text-sm font-medium">{new Date(bet.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-sm text-muted-foreground">Betting Closes</span>
                        <span className="text-sm font-medium">{new Date(bet.closeTime).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-sm text-muted-foreground">Resolution Date</span>
                        <span className="text-sm font-medium">{new Date(bet.resolveTime).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Current Odds</span>
                        <span className="text-sm font-bold text-primary">{bet.odds}</span>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="participants" className="pt-4">
                    <div className="space-y-3">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-bold text-primary">
                              {i}
                            </div>
                            <div>
                              <p className="font-mono text-sm font-medium">0xabcd...{1000 + i}</p>
                              <p className="text-xs text-muted-foreground">
                                {i % 2 === 0 ? "Yes" : "No"} • ${(Math.random() * 500 + 50).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="rules" className="space-y-3 pt-4 text-sm">
                    <div>
                      <h4 className="mb-2 font-semibold">Resolution Criteria</h4>
                      <p className="text-muted-foreground">
                        This bet will be resolved based on the official match result from UEFA. If Real Madrid wins,
                        "Yes" bets win. If Barcelona wins or the match is a draw, "No" bets win.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold">Oracle</h4>
                      <p className="text-muted-foreground">
                        Chainlink Sports Data Oracle will provide the official match result.
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold">Dispute Period</h4>
                      <p className="text-muted-foreground">
                        24 hours after resolution. If disputed, community governance will decide.
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Join Bet */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Place Your Bet</CardTitle>
                <CardDescription>Choose your position and amount</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Your Position</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="h-auto flex-col gap-1 py-3 bg-transparent">
                      <span className="text-lg font-bold">Yes</span>
                      <span className="text-xs text-muted-foreground">Real Madrid Wins</span>
                    </Button>
                    <Button variant="outline" className="h-auto flex-col gap-1 py-3 bg-transparent">
                      <span className="text-lg font-bold">No</span>
                      <span className="text-xs text-muted-foreground">Loses/Draws</span>
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="betAmount">Amount (cUSD)</Label>
                  <Input
                    id="betAmount"
                    type="number"
                    placeholder="100"
                    min="1"
                    step="0.01"
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">Min: $1 • Protocol fee: 2%</p>
                </div>

                <div className="rounded-lg border border-border bg-muted/50 p-3 text-sm">
                  <div className="mb-2 flex justify-between">
                    <span className="text-muted-foreground">Your Bet:</span>
                    <span className="font-medium">${betAmount || "0.00"}</span>
                  </div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-muted-foreground">Protocol Fee:</span>
                    <span className="font-medium">
                      ${betAmount ? (Number.parseFloat(betAmount) * 0.02).toFixed(2) : "0.00"}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2">
                    <span className="font-semibold">Potential Win:</span>
                    <span className="font-bold text-primary">
                      ${betAmount ? (Number.parseFloat(betAmount) * 1.5).toFixed(2) : "0.00"}
                    </span>
                  </div>
                </div>

                <Button
                  className="w-full font-semibold"
                  size="lg"
                  onClick={handleJoinBet}
                  disabled={!betAmount || isJoining}
                >
                  {isJoining ? "Placing Bet..." : "Place Bet"}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  By placing a bet, you agree to the terms and conditions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
