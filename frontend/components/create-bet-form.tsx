"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function CreateBetForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bet Details</CardTitle>
        <CardDescription>Fill in the information about your bet. Make sure all details are accurate.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Bet Title</Label>
            <Input id="title" placeholder="e.g., Real Madrid vs Barcelona - Real Madrid to win" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Provide details about the bet conditions and how it will be resolved..."
              rows={4}
              required
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select required>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="crypto">Crypto</SelectItem>
                  <SelectItem value="entertainment">Entertainment</SelectItem>
                  <SelectItem value="politics">Politics</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="betType">Bet Type</Label>
              <Select required>
                <SelectTrigger id="betType">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="binary">Binary (Yes/No)</SelectItem>
                  <SelectItem value="pool">Community Pool</SelectItem>
                  <SelectItem value="custom">Custom Odds</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="amount">Your Stake (cUSD)</Label>
              <Input id="amount" type="number" placeholder="100" min="1" step="0.01" required />
              <p className="text-xs text-muted-foreground">Minimum: $1 • 2% protocol fee applies</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="odds">Odds Multiplier</Label>
              <Input id="odds" type="number" placeholder="1.5" min="1.01" step="0.01" required />
              <p className="text-xs text-muted-foreground">e.g., 1.5x means you win 1.5x your stake</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="closeTime">Betting Closes At</Label>
            <Input id="closeTime" type="datetime-local" required />
            <p className="text-xs text-muted-foreground">No more bets can be placed after this time</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="resolveTime">Event Resolution Date</Label>
            <Input id="resolveTime" type="datetime-local" required />
            <p className="text-xs text-muted-foreground">When the outcome will be determined</p>
          </div>

          <div className="rounded-lg border border-border bg-muted/50 p-4">
            <h4 className="mb-2 font-semibold">Summary</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Your Stake:</span>
                <span className="font-medium">$100.00 cUSD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Protocol Fee (2%):</span>
                <span className="font-medium">$2.00 cUSD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Potential Winnings:</span>
                <span className="font-medium text-primary">$150.00 cUSD</span>
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full font-semibold" size="lg" disabled={isSubmitting}>
            {isSubmitting ? "Creating Bet..." : "Create Bet"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
