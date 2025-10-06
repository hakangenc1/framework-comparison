"use client"

import { useState, useEffect } from "react"
import { Link } from "@remix-run/react"

interface CartItem {
  id: number
  title: string
  price: number
  imageUrl: string
}

export function CartContent() {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCart(savedCart)
  }, [])

  const removeItem = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index)
    setCart(newCart)
    localStorage.setItem("cart", JSON.stringify(newCart))
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg mb-4">Your cart is empty</p>
        <Link to="/" className="text-primary hover:underline">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-4 mb-8">
        {cart.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex items-center gap-4 border border-border rounded-lg p-4 bg-card"
          >
            <img
              src={item.imageUrl || "https://placehold.co/600x400"}
              alt={item.title}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="text-primary font-bold">${item.price}</p>
            </div>
            <button
              onClick={() => removeItem(index)}
              className="text-destructive hover:text-destructive/80 transition-colors"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between text-xl font-bold mb-6">
          <span className="text-foreground">Total:</span>
          <span className="text-primary">${total}</span>
        </div>
        <button className="w-full bg-primary text-primary-foreground py-3 rounded-md hover:bg-primary/90 transition-colors font-semibold">
          Checkout
        </button>
      </div>
    </div>
  )
}
