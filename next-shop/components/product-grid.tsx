import Link from "next/link"

interface Product {
  id: number
  title: string
  price: number
  imageUrl: string
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products?.map((product) => (
        <div
          key={product.id}
          className="border border-border rounded-lg overflow-hidden bg-card hover:shadow-lg transition-shadow"
        >
          <img src={product.imageUrl || "/placeholder.svg"} alt={product.title} className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="font-semibold text-lg mb-2 text-foreground">{product.title}</h3>
            <p className="text-primary font-bold mb-4">${product.price}</p>
            <Link
              href={`/product/${product.id}`}
              prefetch={true}
              className="block w-full text-center bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90 transition-colors"
            >
              View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}
