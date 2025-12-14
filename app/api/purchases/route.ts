import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { requireAuth } from "@/lib/auth"

// GET /api/purchases - Get user's purchase history
export async function GET() {
  try {
    const user = await requireAuth()
    const purchases = db.purchases.findByUserId(user.id)

    // Enrich with sweet details
    const enrichedPurchases = purchases.map((purchase) => {
      const sweet = db.sweets.findById(purchase.sweetId)
      return {
        ...purchase,
        sweet,
      }
    })

    return NextResponse.json({ purchases: enrichedPurchases })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }
    console.error("[v0] Get purchases error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/purchases - Create a new purchase
export async function POST(request: Request) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    const { sweetId, quantity } = body

    if (!sweetId || !quantity || quantity < 1) {
      return NextResponse.json({ error: "Invalid purchase data" }, { status: 400 })
    }

    // Get the sweet
    const sweet = db.sweets.findById(sweetId)
    if (!sweet) {
      return NextResponse.json({ error: "Sweet not found" }, { status: 404 })
    }

    // Check stock
    if (sweet.stock < quantity) {
      return NextResponse.json({ error: "Insufficient stock" }, { status: 400 })
    }

    // Calculate total price
    const totalPrice = sweet.price * quantity

    // Create purchase
    const purchase = db.purchases.create({
      userId: user.id,
      sweetId,
      quantity,
      totalPrice,
    })

    // Update stock
    db.sweets.update(sweetId, {
      stock: sweet.stock - quantity,
    })

    return NextResponse.json({ purchase }, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }
    console.error("[v0] Create purchase error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
