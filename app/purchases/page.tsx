"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/use-auth"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDistanceToNow } from "date-fns"
import type { Purchase, Sweet } from "@/lib/db"

interface EnrichedPurchase extends Purchase {
  sweet: Sweet | undefined
}

export default function PurchasesPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [purchases, setPurchases] = useState<EnrichedPurchase[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/login")
      } else {
        fetchPurchases()
      }
    }
  }, [user, authLoading, router])

  const fetchPurchases = async () => {
    try {
      const response = await fetch("/api/purchases")
      if (!response.ok) throw new Error("Failed to fetch purchases")
      const data = await response.json()
      setPurchases(data.purchases)
    } catch (error) {
      console.error("[v0] Failed to fetch purchases:", error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex min-h-96 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Purchase History</h1>
          <p className="mt-2 text-muted-foreground">View all your past purchases</p>
        </div>

        {purchases.length === 0 ? (
          <Card>
            <CardContent className="flex min-h-96 flex-col items-center justify-center">
              <p className="text-lg font-medium">No purchases yet</p>
              <p className="text-sm text-muted-foreground">Start shopping to see your purchase history</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {purchases.map((purchase) => (
              <Card key={purchase.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{purchase.sweet?.name || "Unknown Sweet"}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {formatDistanceToNow(new Date(purchase.createdAt), { addSuffix: true })}
                  </p>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Quantity:</span>
                    <span className="font-medium">{purchase.quantity}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per unit:</span>
                    <span className="font-medium">${(purchase.totalPrice / purchase.quantity).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-medium">Total:</span>
                    <span className="text-lg font-bold">${purchase.totalPrice.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
