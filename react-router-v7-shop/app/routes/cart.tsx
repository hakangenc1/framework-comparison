import { Link } from "react-router"
import { CartContent } from "../components/cart-content"

export default function CartPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">React Router v7 Shop</h1>
            <div className="flex gap-6">
              <Link to="/" prefetch="intent" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link to="/cart" prefetch="intent" className="text-foreground hover:text-primary transition-colors">
                Cart
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-foreground">Shopping Cart</h1>
        <CartContent />
      </main>
    </div>
  )
}
