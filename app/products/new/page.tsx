import { ProductForm } from "@/components/ProductForm";
import { getCategories } from "@/lib/api";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "New product",
};

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <Link href="/products" className="text-sm text-stone-600 underline">
          Back to products
        </Link>
        <h1 className="mt-3 text-2xl font-medium">New product</h1>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}
