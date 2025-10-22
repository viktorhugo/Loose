import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface BetCardProps {
  bet: {
    id: string
    title: string
    description: string
    category: string
    amount: string
    odds: string
    closeTime: string
    participants: number
    poolSize: string
  }
}

export function BetCard({ bet }: BetCardProps) {
  const timeRemaining = getTimeRemaining(bet.closeTime)

  return (
    <Card className="group relative flex flex-col overflow-hidden border-border/40 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
      <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />

      <CardHeader className="relative space-y-3">
        <div className="flex items-start justify-between gap-2">
          <Badge variant="secondary" className="text-xs font-medium">
            {bet.category}
          </Badge>
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {timeRemaining}
          </span>
        </div>
        <h3 className="text-lg font-bold leading-tight text-balance">{bet.title}</h3>
      </CardHeader>

      <CardContent className="relative flex-1 space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{bet.description}</p>

        <div className="grid grid-cols-2 gap-3 rounded-xl bg-muted/50 p-4">
          <div>
            <p className="mb-1 text-xs font-medium text-muted-foreground">Pool Size</p>
            <p className="text-xl font-bold">${bet.poolSize}</p>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-muted-foreground">Potential</p>
            <p className="text-xl font-bold text-primary">{bet.odds}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <span className="font-medium">{bet.participants} participants</span>
        </div>
      </CardContent>

      <CardFooter className="relative">
        <Button asChild className="w-full font-semibold">
          <Link href={`/bet/${bet.id}`}>Place Bet</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

function getTimeRemaining(closeTime: string): string {
  const now = new Date()
  const close = new Date(closeTime)
  const diff = close.getTime() - now.getTime()

  if (diff < 0) return "Closed"

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

  if (days > 0) return `${days}d ${hours}h left`
  if (hours > 0) return `${hours}h left`
  return "Closing soon"
}
