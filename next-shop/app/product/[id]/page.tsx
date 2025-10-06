import Link from "next/link";
import { Suspense } from "react";
import { AddToCartButton } from "../../../components/add-to-cart-button";
import { ReviewsSkeleton } from "../../../components/reviews-skeleton";
import { Reviews } from "../../../components/reviews";

async function getProduct(id: string) {
  const res = await fetch(`http://localhost:3001/api/products/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = await getProduct(id);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Next.js Shop</h1>
            <div className="flex gap-6">
              <Link
                href="/"
                className="text-foreground hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                href="/cart"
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
            <Reviews productId={id} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
