import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-medium">Product not found</h1>
      <p className="text-sm text-stone-600">
        This product does not exist or may have been deleted.
      </p>
      <Link href="/products" className="text-sm underline">
        Back to products
      </Link>
    </div>
  );
}
