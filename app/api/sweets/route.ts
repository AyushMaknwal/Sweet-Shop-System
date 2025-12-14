import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

// GET /api/sweets - Get all sweets (public)
export async function GET() {
  try {
    const sweets = db.sweets.getAll()
    return NextResponse.json({ sweets })
  } catch (error) {
    console.error("[v0] Get sweets error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/sweets - Create a new sweet (admin only)
export async function POST(request: Request) {
  try {
    await requireAdmin()

    const body = await request.json()
    const { name, description, price, stock, category, imageUrl } = body

    if (!name || !description || price === undefined || stock === undefined || !category) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    if (price < 0 || stock < 0) {
      return NextResponse.json({ error: "Price and stock must be non-negative" }, { status: 400 })
    }

    const sweet = db.sweets.create({
      name,
      description,
      price: Number(price),
      stock: Number(stock),
      category,
      imageUrl,
    })

    return NextResponse.json({ sweet }, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.message.includes("Forbidden")) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }
    console.error("[v0] Create sweet error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
