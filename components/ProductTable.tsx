import { formatPrice, formatRating } from "@/lib/format";
import type { Product } from "@/lib/types";
import Link from "next/link";
import { ProductImage } from "./ProductImage";

type ProductTableProps = {
  products: Product[];
};

export function ProductTable({ products }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-md border border-stone-200 bg-white px-4 py-10 text-center text-sm text-stone-500">
        No products match these filters.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-md border border-stone-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-stone-200 bg-stone-50 text-stone-600">
          <tr>
            <th className="px-4 py-3 font-medium">Product</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Price</th>
            <th className="px-4 py-3 font-medium">Rating</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b border-stone-100 last:border-0">
              <td className="px-4 py-3">
                <Link
                  href={`/products/${product.id}`}
                  className="flex items-center gap-3 text-stone-800 hover:underline"
                >
                  <ProductImage
                    src={product.image_url}
                    alt={product.name}
                    className="h-12 w-12 shrink-0 rounded"
                  />
                  <span>{product.name}</span>
                </Link>
              </td>
              <td className="px-4 py-3 text-stone-600">
                {product.category?.name ?? "—"}
              </td>
              <td className="px-4 py-3 text-stone-700">
                {formatPrice(product.price)}
              </td>
              <td className="px-4 py-3 text-stone-700">
                {formatRating(product.rating)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
