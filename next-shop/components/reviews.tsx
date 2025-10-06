async function getReviews(productId: string) {
  const res = await fetch(`http://localhost:3001/api/reviews/${productId}`, {
    cache: "no-store",
  })
  if (!res.ok) throw new Error("Failed to fetch reviews")
  return res.json()
}

interface Review {
  id: string
  author: string
  rating: number
  comment: string
  date: string
}

export async function Reviews({ productId }: { productId: string }) {
  const reviews: Review[] = await getReviews(productId)

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review.id} className="border border-border rounded-lg p-4 bg-card">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-foreground">{review.author}</span>
            <span className="text-sm text-muted-foreground">{new Date(review.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < review.rating ? "text-yellow-500" : "text-gray-300"}>
                ★
              </span>
            ))}
          </div>
          <p className="text-muted-foreground">{review.comment}</p>
        </div>
      ))}
    </div>
  )
}
