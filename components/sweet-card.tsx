import type React from "react"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Sweet } from "@/lib/db"

interface SweetCardProps {
  sweet: Sweet
  action?: React.ReactNode
}

export function SweetCard({ sweet, action }: SweetCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={sweet.imageUrl || "/placeholder.svg?height=300&width=300"}
          alt={sweet.name}
          fill
          className="object-cover transition-transform hover:scale-105"
        />
        {sweet.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <Badge variant="destructive" className="text-lg">
              Out of Stock
            </Badge>
          </div>
        )}
      </div>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold leading-tight">{sweet.name}</h3>
          <Badge variant="secondary">{sweet.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{sweet.description}</p>
        <div className="mt-3 flex items-baseline justify-between">
          <p className="text-2xl font-bold">${sweet.price.toFixed(2)}</p>
          <p className="text-sm text-muted-foreground">Stock: {sweet.stock}</p>
        </div>
      </CardContent>
      {action && <CardFooter className="pt-0">{action}</CardFooter>}
    </Card>
  )
}
