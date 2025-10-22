import { Header } from "@/components/header"
import { BetDetails } from "@/components/bet-details"

export default function BetDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <BetDetails betId={params.id} />
    </div>
  )
}
