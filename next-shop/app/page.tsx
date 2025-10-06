import Link from "next/link"
import { ProductGrid } from "../components/product-grid"

async function getProducts() {
  const res = await fetch("http://localhost:3001/api/products", {
    cache: "no-store",
  })
  if (!res.ok) throw new Error("Failed to fetch products")
  return res.json()
}

export default async function HomePage() {
  const products = await getProducts()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Next.js Shop</h1>
            <div className="flex gap-6">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/cart" className="text-foreground hover:text-primary transition-colors">
                Cart
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-foreground">Products</h2>
        <ProductGrid products={products} />
      </main>
    </div>
  )
}
