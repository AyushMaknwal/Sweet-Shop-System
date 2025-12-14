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

interface RestockDialogProps {
  sweet: Sweet | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function RestockDialog({ sweet, open, onOpenChange, onSuccess }: RestockDialogProps) {
  const [quantity, setQuantity] = useState(10)
  const [loading, setLoading] = useState(false)

  if (!sweet) return null

  const handleRestock = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch(`/api/sweets/${sweet.id}/restock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error)
      }

      toast.success("Stock updated successfully!")
      onOpenChange(false)
      setQuantity(10)
      onSuccess()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Restock failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={handleRestock}>
          <DialogHeader>
            <DialogTitle>Restock {sweet.name}</DialogTitle>
            <DialogDescription>Add more stock to this sweet</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity to Add</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number.parseInt(e.target.value))}
                required
              />
              <p className="text-xs text-muted-foreground">Current stock: {sweet.stock}</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">New Stock:</span>
                <span className="text-2xl font-bold">{sweet.stock + quantity}</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Confirm Restock"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
