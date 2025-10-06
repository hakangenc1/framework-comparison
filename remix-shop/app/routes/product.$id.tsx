import { defer, type LoaderFunctionArgs } from "@remix-run/node";
import { useLoaderData, Link, Await } from "@remix-run/react";
import { Suspense } from "react";
import { AddToCartButton } from "../components/add-to-cart-button";
import { ReviewsSkeleton } from "../components/reviews-skeleton";

async function getProduct(id: string) {
  const res = await fetch(`http://localhost:3001/api/products/${id}`);
  return res.json();
}

async function getReviews(id: string) {
  const res = await fetch(`http://localhost:3001/api/reviews/${id}`);
  return res.json();
}

export async function loader({ params }: LoaderFunctionArgs) {
  const product = await getProduct(params.id!);
  // Defer reviews to enable streaming
  const reviewsPromise = getReviews(params.id!);

  return defer({ product, reviews: reviewsPromise });
}

export default function ProductPage() {
  const { product, reviews } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Remix Shop</h1>
            <div className="flex gap-6">
              <Link
                to="/"
                prefetch="intent"
                className="text-foreground hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                to="/cart"
                prefetch="intent"
                className="text-foreground hover:text-primary transition-colors"
              >
                Cart
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <img
              src={product.imageUrl || "/placeholder.svg"}
              alt={product.title}
              className="w-full rounded-lg border border-border"
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              {product.title}
            </h1>
            <p className="text-3xl font-bold text-primary mb-6">
              ${product.price}
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>
            <AddToCartButton product={product} />
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <h2 className="text-2xl font-bold mb-6 text-foreground">
            Customer Reviews
          </h2>
          <Suspense fallback={<ReviewsSkeleton />}>
            <Await resolve={reviews}>
              {(reviewsData) => (
                <div className="space-y-6">
                  {reviewsData.map((review: any) => (
                    <div
                      key={review.id}
                      className="border border-border rounded-lg p-4 bg-card"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-foreground">
                          {review.author}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className={
                              i < review.rating
                                ? "text-yellow-500"
                                : "text-gray-300"
                            }
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </Await>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
