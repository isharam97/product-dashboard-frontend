import { Pagination } from "@/components/Pagination";
import { ProductFiltersForm } from "@/components/ProductFilters";
import { ProductTable } from "@/components/ProductTable";
import { getCategories, getProducts } from "@/lib/api";
import { buildQuery, firstParam } from "@/lib/query";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products",
};

type ProductsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const filters = {
    search: firstParam(params.search),
    category_id: firstParam(params.category_id),
    min_price: firstParam(params.min_price),
    max_price: firstParam(params.max_price),
    sort_by: firstParam(params.sort_by),
    sort_dir: firstParam(params.sort_dir),
    page: firstParam(params.page),
    per_page: "10",
  };

  const query = buildQuery(filters);
  const [products, categories] = await Promise.all([
    getProducts(query),
    getCategories(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-medium">Products</h1>
          <p className="mt-1 text-sm text-stone-600">
            Search, filter, and sort the catalog.
          </p>
        </div>
        <Link
          href="/products/new"
          className="rounded-md bg-stone-800 px-4 py-2 text-sm text-white hover:bg-stone-700"
        >
          New product
        </Link>
      </div>

      <ProductFiltersForm key={query} categories={categories} filters={filters} />
      <ProductTable products={products.data} />
      <Pagination
        currentPage={products.meta.current_page}
        lastPage={products.meta.last_page}
        total={products.meta.total}
        from={products.meta.from}
        to={products.meta.to}
        filters={filters}
      />
    </div>
  );
}
