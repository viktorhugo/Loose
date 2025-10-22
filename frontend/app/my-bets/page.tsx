import { Header } from "@/components/header"
import { MyBetsContent } from "@/components/my-bets-content"

export default function MyBetsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <MyBetsContent />
    </div>
  )
}
