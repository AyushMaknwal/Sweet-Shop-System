import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Candy, ShoppingBag, Star, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <Candy className="h-20 w-20 text-primary" />
              </div>
              <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Welcome to Sweet Shop
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
                Indulge in our carefully curated collection of premium sweets, candies, and confections. Every treat is
                a celebration of flavor and quality.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button asChild size="lg" className="text-lg">
                  <Link href="/shop">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Start Shopping
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg bg-transparent">
                  <Link href="/register">Create Account</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Premium Quality</h3>
                <p className="text-muted-foreground">
                  Only the finest ingredients and recipes for an unforgettable taste experience
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Wide Selection</h3>
                <p className="text-muted-foreground">
                  From classic favorites to unique artisanal creations, we have something for everyone
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <Candy className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Fresh Daily</h3>
                <p className="text-muted-foreground">
                  Our inventory is regularly updated with fresh batches to ensure peak flavor
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
