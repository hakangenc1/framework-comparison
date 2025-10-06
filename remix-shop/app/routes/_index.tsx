import { json, type LoaderFunctionArgs } from "@remix-run/node";
import { useLoaderData, Link, Await } from "@remix-run/react";
import { Suspense } from "react";
import { BadParent } from "../components/bad-component";

export async function loader({ request }: LoaderFunctionArgs) {
  const res = await fetch("http://localhost:3001/api/products");
  const products = await res.json();
  return json({ products });
}

export default function Index() {
  const { products } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Remix Shop</h1>
            {/* <BadParent /> */}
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
        <h2 className="text-3xl font-bold mb-8 text-foreground">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Suspense fallback={<div>Loading...</div>}>
            <Await resolve={products}>
              {(productsData) => (
                <>
                  {productsData.map((product: any) => (
                    <div
                      key={product.id}
                      className="border border-border rounded-lg overflow-hidden bg-card hover:shadow-lg transition-shadow"
                    >
                      <img
                        src={product.imageUrl || "/placeholder.svg"}
                        alt={product.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="font-semibold text-lg mb-2 text-foreground">
                          {product.title}
                        </h3>
                        <p className="text-primary font-bold mb-4">
                          ${product.price}
                        </p>
                        <Link
                          to={`/product/${product.id}`}
                          prefetch="intent"
                          className="block w-full text-center bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90 transition-colors"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </Await>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
