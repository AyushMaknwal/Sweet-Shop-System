import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

// POST /api/sweets/:id/restock - Restock a sweet (admin only)
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin()

    const { id } = await params
    const body = await request.json()
    const { quantity } = body

    if (!quantity || quantity < 1) {
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 })
    }

    const sweet = db.sweets.findById(id)
    if (!sweet) {
      return NextResponse.json({ error: "Sweet not found" }, { status: 404 })
    }

    // Update stock
    const updatedSweet = db.sweets.update(id, {
      stock: sweet.stock + quantity,
    })

    return NextResponse.json({ sweet: updatedSweet })
  } catch (error) {
    if (error instanceof Error && error.message.includes("Forbidden")) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }
    console.error("[v0] Restock sweet error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
