import { Header } from "@/components/header"
import { CreateBetForm } from "@/components/create-bet-form"

export default function CreateBetPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold">Create a New Bet</h1>
            <p className="text-muted-foreground">
              Set up your custom bet and let others join. All bets are secured by smart contracts.
            </p>
          </div>

          <CreateBetForm />
        </div>
      </div>
    </div>
  )
}
