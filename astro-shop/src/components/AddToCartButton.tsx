"use client"

import { useState } from "react"

interface Product {
  id: number
  title: string
  price: number
  imageUrl: string
  description: string
}

interface AddToCartButtonProps {
  product: Product
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    cart.push(product)
    localStorage.setItem("cart", JSON.stringify(cart))

    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <button
      onClick={handleAddToCart}
      className="w-full bg-primary text-primary-foreground py-3 rounded-md hover:bg-primary/90 transition-colors font-semibold"
    >
      {added ? "✓ Added to Cart" : "Add to Cart"}
    </button>
  )
}
