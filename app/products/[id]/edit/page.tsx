import { ProductForm } from "@/components/ProductForm";
import { getCategories, getProduct } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type EditProductPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Edit product",
};

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;

  let product;
  try {
    product = await getProduct(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <Link href={`/products/${product.id}`} className="text-sm text-stone-600 underline">
          Back to product
        </Link>
        <h1 className="mt-3 text-2xl font-medium">Edit product</h1>
      </div>
      <ProductForm categories={categories} product={product} />
    </div>
  );
}
