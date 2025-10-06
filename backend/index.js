const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

// Configuration
const LATENCY_MS = Number.parseInt(process.env.LATENCY_MS || "750", 10)
const VARIANCE_MS = Number.parseInt(process.env.VARIANCE_MS || "250", 10)

// Mock data
const products = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Product ${i + 1}`,
  description: `This is a detailed description for Product ${i + 1}. It features high-quality materials and excellent craftsmanship.`,
  price: Math.floor(Math.random() * 200) + 20,
  imageUrl: `https://picsum.photos/300/300`,
}))

const reviews = {
  // Generate 3-5 reviews per product
  ...Object.fromEntries(
    products.map((p) => [
      p.id,
      Array.from({ length: Math.floor(Math.random() * 3) + 3 }, (_, i) => ({
        id: `${p.id}-${i}`,
        author: `Customer ${i + 1}`,
        rating: Math.floor(Math.random() * 2) + 4, // 4-5 stars
        comment: `Great product! I've been using Product ${p.id} for a while now and it's excellent.`,
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      })),
    ]),
  ),
}

// Helper to simulate latency
const delay = () => {
  const variance = Math.random() * VARIANCE_MS * 2 - VARIANCE_MS
  const totalDelay = Math.max(0, LATENCY_MS + variance)
  return new Promise((resolve) => setTimeout(resolve, totalDelay))
}

// Routes
app.get("/api/products", async (req, res) => {
  res.json(products)
})

app.get("/api/products/:id", async (req, res) => {
  const product = products.find((p) => p.id === Number.parseInt(req.params.id))
  if (!product) {
    return res.status(404).json({ error: "Product not found" })
  }
  res.json(product)
})

app.get("/api/reviews/:id", async (req, res) => {
  await delay() // Simulate network latency
  const productReviews = reviews[Number.parseInt(req.params.id)] || []
  res.json(productReviews)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`)
  console.log(`Latency: ${LATENCY_MS}ms ± ${VARIANCE_MS}ms`)
})
