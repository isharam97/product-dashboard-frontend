"use client";

import { buildQuery } from "@/lib/query";
import type { Category, ProductFilters } from "@/lib/types";
import { useRouter } from "next/navigation";
import { FormEvent, useTransition } from "react";

type ProductFiltersFormProps = {
  categories: Category[];
  filters: ProductFilters;
};

export function ProductFiltersForm({
  categories,
  filters,
}: ProductFiltersFormProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function applyFilters(formData: FormData) {
    const query = buildQuery({
      search: String(formData.get("search") ?? "").trim(),
      category_id: String(formData.get("category_id") ?? ""),
      min_price: String(formData.get("min_price") ?? ""),
      max_price: String(formData.get("max_price") ?? ""),
      sort_by: String(formData.get("sort_by") ?? ""),
      sort_dir: String(formData.get("sort_dir") ?? ""),
      page: "1",
    });

    startTransition(() => {
      router.push(query ? `/products?${query}` : "/products", { scroll: false });
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applyFilters(new FormData(event.currentTarget));
  }

  function handleReset() {
    startTransition(() => {
      router.push("/products", { scroll: false });
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-md border border-stone-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6"
    >
      <label className="text-sm text-stone-700 lg:col-span-2">
        Search
        <input
          type="search"
          name="search"
          defaultValue={filters.search ?? ""}
          placeholder="Product name"
          className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
        />
      </label>

      <label className="text-sm text-stone-700">
        Category
        <select
          name="category_id"
          defaultValue={filters.category_id ?? ""}
          className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">All</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className="text-sm text-stone-700">
        Min price
        <input
          type="number"
          name="min_price"
          min="0"
          step="0.01"
          defaultValue={filters.min_price ?? ""}
          className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
        />
      </label>

      <label className="text-sm text-stone-700">
        Max price
        <input
          type="number"
          name="max_price"
          min="0"
          step="0.01"
          defaultValue={filters.max_price ?? ""}
          className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
        />
      </label>

      <label className="text-sm text-stone-700">
        Sort
        <select
          name="sort_by"
          defaultValue={filters.sort_by ?? "created_at"}
          className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
        >
          <option value="created_at">Newest</option>
          <option value="price">Price</option>
          <option value="rating">Rating</option>
          <option value="name">Name</option>
        </select>
      </label>

      <label className="text-sm text-stone-700">
        Direction
        <select
          name="sort_dir"
          defaultValue={filters.sort_dir ?? "desc"}
          className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </label>

      <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-6">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-stone-800 px-4 py-2 text-sm text-white hover:bg-stone-700 disabled:opacity-60"
        >
          {pending ? "Applying..." : "Apply"}
        </button>
        <button
          type="button"
          onClick={handleReset}
          disabled={pending}
          className="rounded-md border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 disabled:opacity-60"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
