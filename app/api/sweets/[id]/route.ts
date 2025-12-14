import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { requireAdmin } from "@/lib/auth"

// GET /api/sweets/:id - Get a single sweet
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const sweet = db.sweets.findById(id)

    if (!sweet) {
      return NextResponse.json({ error: "Sweet not found" }, { status: 404 })
    }

    return NextResponse.json({ sweet })
  } catch (error) {
    console.error("[v0] Get sweet error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// PUT /api/sweets/:id - Update a sweet (admin only)
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin()

    const { id } = await params
    const body = await request.json()
    const { name, description, price, stock, category, imageUrl } = body

    const sweet = db.sweets.update(id, {
      name,
      description,
      price: price !== undefined ? Number(price) : undefined,
      stock: stock !== undefined ? Number(stock) : undefined,
      category,
      imageUrl,
    })

    if (!sweet) {
      return NextResponse.json({ error: "Sweet not found" }, { status: 404 })
    }

    return NextResponse.json({ sweet })
  } catch (error) {
    if (error instanceof Error && error.message.includes("Forbidden")) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }
    console.error("[v0] Update sweet error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// DELETE /api/sweets/:id - Delete a sweet (admin only)
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin()

    const { id } = await params
    const success = db.sweets.delete(id)

    if (!success) {
      return NextResponse.json({ error: "Sweet not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Sweet deleted successfully" })
  } catch (error) {
    if (error instanceof Error && error.message.includes("Forbidden")) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }
    console.error("[v0] Delete sweet error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
