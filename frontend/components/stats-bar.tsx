export function StatsBar() {
  return (
    <section className="border-b border-border bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <div className="text-center">
            <p className="mb-1 text-3xl font-bold text-primary">$2.4M</p>
            <p className="text-sm text-muted-foreground">Total Volume</p>
          </div>
          <div className="text-center">
            <p className="mb-1 text-3xl font-bold text-primary">12,450</p>
            <p className="text-sm text-muted-foreground">Active Users</p>
          </div>
          <div className="text-center">
            <p className="mb-1 text-3xl font-bold text-primary">2%</p>
            <p className="text-sm text-muted-foreground">Protocol Fee</p>
          </div>
          <div className="text-center">
            <p className="mb-1 text-3xl font-bold text-primary">$0.001</p>
            <p className="text-sm text-muted-foreground">Avg. Gas Fee</p>
          </div>
        </div>
      </div>
    </section>
  )
}
