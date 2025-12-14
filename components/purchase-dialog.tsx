"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Sweet } from "@/lib/db"
import { toast } from "sonner"

interface PurchaseDialogProps {
  sweet: Sweet | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function PurchaseDialog({ sweet, open, onOpenChange, onSuccess }: PurchaseDialogProps) {
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(false)

  if (!sweet) return null

  const totalPrice = sweet.price * quantity

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/purchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sweetId: sweet.id,
          quantity,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error)
      }

      toast.success("Purchase successful!")
      onOpenChange(false)
      setQuantity(1)
      onSuccess()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Purchase failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={handlePurchase}>
          <DialogHeader>
            <DialogTitle>Purchase {sweet.name}</DialogTitle>
            <DialogDescription>Select the quantity you would like to purchase</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                max={sweet.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number.parseInt(e.target.value))}
                required
              />
              <p className="text-xs text-muted-foreground">Available stock: {sweet.stock}</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Total Price:</span>
                <span className="text-2xl font-bold">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Processing..." : "Confirm Purchase"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
