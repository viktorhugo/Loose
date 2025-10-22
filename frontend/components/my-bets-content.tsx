"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAccount } from "wagmi"
import Link from "next/link"

export function MyBetsContent() {
  const { address, isConnected } = useAccount()

  // Mock data - in real app, fetch user's bets from blockchain
  const activeBets = [
    {
      id: "1",
      title: "Real Madrid vs Barcelona",
      position: "Yes",
      amount: "250",
      potentialWin: "375",
      status: "Active",
      closeTime: "2025-01-25T20:00:00",
    },
    {
      id: "3",
      title: "Lakers vs Warriors",
      position: "No",
      amount: "75",
      potentialWin: "135",
      status: "Active",
      closeTime: "2025-01-23T19:30:00",
    },
  ]

  const settledBets = [
    {
      id: "5",
      title: "Super Bowl 2024 Winner",
      position: "Yes",
      amount: "100",
      result: "Won",
      payout: "180",
      settledAt: "2025-01-15T22:00:00",
    },
    {
      id: "6",
      title: "Bitcoin to reach $50k",
      position: "No",
      amount: "50",
      result: "Lost",
      payout: "0",
      settledAt: "2025-01-10T12:00:00",
    },
  ]

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <svg className="h-10 w-10 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
          </div>
          <h2 className="mb-3 text-2xl font-bold">Connect Your Wallet</h2>
          <p className="mb-6 text-muted-foreground">
            Please connect your wallet to view your betting history and active bets.
          </p>
          <Button size="lg">Connect Wallet</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">My Bets</h1>
        <p className="text-muted-foreground">Track your active bets and view your betting history</p>
      </div>

      {/* Stats Overview */}
      <div className="mb-8 grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Wagered</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">$475</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Bets</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{activeBets.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Won</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-success">$180</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Win Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">50%</p>
          </CardContent>
        </Card>
      </div>

      {/* Bets Tabs */}
      <Tabs defaultValue="active" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="active">Active Bets ({activeBets.length})</TabsTrigger>
          <TabsTrigger value="settled">Settled ({settledBets.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeBets.map((bet) => (
            <Card key={bet.id}>
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{bet.title}</h3>
                      <Badge variant="secondary">{bet.status}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Position: </span>
                        <span className="font-medium">{bet.position}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Amount: </span>
                        <span className="font-medium">${bet.amount}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Potential Win: </span>
                        <span className="font-medium text-primary">${bet.potentialWin}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Closes: </span>
                        <span className="font-medium">{new Date(bet.closeTime).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <Button asChild variant="outline">
                    <Link href={`/bet/${bet.id}`}>View Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="settled" className="space-y-4">
          {settledBets.map((bet) => (
            <Card key={bet.id}>
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{bet.title}</h3>
                      <Badge
                        variant={bet.result === "Won" ? "default" : "destructive"}
                        className={bet.result === "Won" ? "bg-success text-success-foreground" : ""}
                      >
                        {bet.result}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Position: </span>
                        <span className="font-medium">{bet.position}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Wagered: </span>
                        <span className="font-medium">${bet.amount}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Payout: </span>
                        <span className={`font-medium ${bet.result === "Won" ? "text-success" : "text-destructive"}`}>
                          ${bet.payout}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Settled: </span>
                        <span className="font-medium">{new Date(bet.settledAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <Button asChild variant="outline">
                    <Link href={`/bet/${bet.id}`}>View Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
