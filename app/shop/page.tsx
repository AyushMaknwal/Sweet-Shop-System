"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { SweetCard } from "@/components/sweet-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ShoppingCart, Search } from "lucide-react"
import type { Sweet } from "@/lib/db"
import { useAuth } from "@/lib/use-auth"
import { useRouter } from "next/navigation"
import { PurchaseDialog } from "@/components/purchase-dialog"

export default function ShopPage() {
  const [sweets, setSweets] = useState<Sweet[]>([])
  const [filteredSweets, setFilteredSweets] = useState<Sweet[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [selectedSweet, setSelectedSweet] = useState<Sweet | null>(null)
  const [isPurchaseDialogOpen, setIsPurchaseDialogOpen] = useState(false)
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    fetchSweets()
  }, [])

  useEffect(() => {
    filterSweets()
  }, [sweets, searchQuery, categoryFilter])

  const fetchSweets = async () => {
    try {
      const response = await fetch("/api/sweets")
      const data = await response.json()
      setSweets(data.sweets)
    } catch (error) {
      console.error("[v0] Failed to fetch sweets:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterSweets = () => {
    let filtered = sweets

    if (searchQuery) {
      filtered = filtered.filter(
        (sweet) =>
          sweet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sweet.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((sweet) => sweet.category === categoryFilter)
    }

    setFilteredSweets(filtered)
  }

  const categories = Array.from(new Set(sweets.map((sweet) => sweet.category)))

  const handlePurchase = (sweet: Sweet) => {
    if (!user) {
      router.push("/login")
      return
    }
    setSelectedSweet(sweet)
    setIsPurchaseDialogOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-balance">Sweet Shop</h1>
              <p className="mt-2 text-muted-foreground">Discover our delicious collection of premium sweets</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search sweets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-96 animate-pulse rounded-lg bg-muted" />
            ))}
          </div>
        ) : filteredSweets.length === 0 ? (
          <div className="flex min-h-96 flex-col items-center justify-center rounded-lg border border-dashed">
            <p className="text-lg font-medium">No sweets found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredSweets.map((sweet) => (
              <SweetCard
                key={sweet.id}
                sweet={sweet}
                action={
                  <Button className="w-full" disabled={sweet.stock === 0} onClick={() => handlePurchase(sweet)}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {sweet.stock === 0 ? "Out of Stock" : "Add to Cart"}
                  </Button>
                }
              />
            ))}
          </div>
        )}
      </main>

      <PurchaseDialog
        sweet={selectedSweet}
        open={isPurchaseDialogOpen}
        onOpenChange={setIsPurchaseDialogOpen}
        onSuccess={fetchSweets}
      />
    </div>
  )
}
