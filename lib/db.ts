// In-memory database for development (replace with real DB in production)
import { v4 as uuidv4 } from "uuid"

export interface User {
  id: string
  username: string
  email: string
  password: string // hashed
  role: "customer" | "admin"
  createdAt: Date
}

export interface Sweet {
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
  imageUrl?: string
  createdAt: Date
  updatedAt: Date
}

export interface Purchase {
  id: string
  userId: string
  sweetId: string
  quantity: number
  totalPrice: number
  createdAt: Date
}

// In-memory storage
const users: User[] = []
const sweets: Sweet[] = []
const purchases: Purchase[] = []

// Seed data
export function seedDatabase() {
  // Add admin user
  users.push({
    id: uuidv4(),
    username: "admin",
    email: "admin@sweetshop.com",
    password: "$2a$10$X7QW9Y.7z1qZJ5vZ8X7QW9Y.7z1qZJ5vZ8X7QW9Y.7z1qZJ5vZ8", // 'admin123' hashed
    role: "admin",
    createdAt: new Date(),
  })

  // Add sample sweets
  sweets.push(
    {
      id: uuidv4(),
      name: "Chocolate Truffles",
      description: "Rich dark chocolate truffles with a creamy center",
      price: 12.99,
      stock: 50,
      category: "Chocolate",
      imageUrl: "/chocolate-truffles.png",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      name: "Strawberry Bonbons",
      description: "Sweet strawberry-flavored hard candies",
      price: 5.99,
      stock: 100,
      category: "Hard Candy",
      imageUrl: "/strawberry-bonbons.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      name: "Vanilla Fudge",
      description: "Smooth and creamy vanilla fudge",
      price: 8.99,
      stock: 30,
      category: "Fudge",
      imageUrl: "/vanilla-fudge.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      name: "Gummy Bears",
      description: "Colorful fruit-flavored gummy bears",
      price: 4.99,
      stock: 150,
      category: "Gummies",
      imageUrl: "/gummy-bears.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  )
}

// Initialize database
seedDatabase()

// Database operations
export const db = {
  users: {
    findByEmail: (email: string) => users.find((u) => u.email === email),
    findByUsername: (username: string) => users.find((u) => u.username === username),
    findById: (id: string) => users.find((u) => u.id === id),
    create: (user: Omit<User, "id" | "createdAt">) => {
      const newUser: User = {
        ...user,
        id: uuidv4(),
        createdAt: new Date(),
      }
      users.push(newUser)
      return newUser
    },
    getAll: () => users,
  },
  sweets: {
    getAll: () => sweets,
    findById: (id: string) => sweets.find((s) => s.id === id),
    create: (sweet: Omit<Sweet, "id" | "createdAt" | "updatedAt">) => {
      const newSweet: Sweet = {
        ...sweet,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      sweets.push(newSweet)
      return newSweet
    },
    update: (id: string, updates: Partial<Omit<Sweet, "id" | "createdAt">>) => {
      const index = sweets.findIndex((s) => s.id === id)
      if (index === -1) return null
      sweets[index] = {
        ...sweets[index],
        ...updates,
        updatedAt: new Date(),
      }
      return sweets[index]
    },
    delete: (id: string) => {
      const index = sweets.findIndex((s) => s.id === id)
      if (index === -1) return false
      sweets.splice(index, 1)
      return true
    },
  },
  purchases: {
    getAll: () => purchases,
    findByUserId: (userId: string) => purchases.filter((p) => p.userId === userId),
    create: (purchase: Omit<Purchase, "id" | "createdAt">) => {
      const newPurchase: Purchase = {
        ...purchase,
        id: uuidv4(),
        createdAt: new Date(),
      }
      purchases.push(newPurchase)
      return newPurchase
    },
  },
}
