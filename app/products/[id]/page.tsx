import { ApiError } from "@/lib/api-error";
import { getProduct } from "@/lib/api";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeleteProductButton } from "@/components/DeleteProductButton";
import { ProductImage } from "@/components/ProductImage";
import { UploadImageForm } from "@/components/UploadImageForm";
import { formatDate, formatPrice, formatRating } from "@/lib/format";
import Link from "next/link";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

async function loadProduct(id: string) {
  try {
    return await getProduct(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const product = await getProduct(id);
    return { title: product.name };
  } catch {
    return { title: "Product" };
  }
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await loadProduct(id);

  return (
    <div className="space-y-6">
      <Link href="/products" className="text-sm text-stone-600 underline">
        Back to products
      </Link>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <ProductImage
          src={product.image_url}
          alt={product.name}
          className="h-80 w-full rounded-md"
          sizes="(min-width: 1024px) 22rem, 100vw"
        />

        <div className="space-y-4">
          <div>
            <p className="text-sm text-stone-500">
              {product.category?.name ?? "Uncategorized"}
            </p>
            <h1 className="mt-1 text-2xl font-medium">{product.name}</h1>
          </div>

          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-stone-500">Price</dt>
              <dd className="mt-1 text-stone-800">{formatPrice(product.price)}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Rating</dt>
              <dd className="mt-1 text-stone-800">{formatRating(product.rating)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-stone-500">Description</dt>
              <dd className="mt-1 whitespace-pre-wrap text-stone-700">
                {product.description || "No description provided."}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500">Created</dt>
              <dd className="mt-1 text-stone-700">{formatDate(product.created_at)}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Updated</dt>
              <dd className="mt-1 text-stone-700">{formatDate(product.updated_at)}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/products/${product.id}/edit`}
              className="rounded-md bg-stone-800 px-4 py-2 text-sm text-white hover:bg-stone-700"
            >
              Edit
            </Link>
            <DeleteProductButton productId={product.id} />
          </div>
        </div>
      </div>

      <section className="max-w-md rounded-md border border-stone-200 bg-white p-4">
        <h2 className="mb-3 text-base font-medium">Image</h2>
        <UploadImageForm productId={product.id} />
      </section>
    </div>
  );
}
