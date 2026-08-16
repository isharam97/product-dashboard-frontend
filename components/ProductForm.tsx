"use client";

import {
  createProductAction,
  updateProductAction,
} from "@/lib/actions/products";
import type { ActionState, Category, Product } from "@/lib/types";
import { useActionState } from "react";
import { Alert } from "./Alert";
import { FieldError } from "./FieldError";
import { ProductImage } from "./ProductImage";

const initialState: ActionState = {};

type ProductFormProps = {
  categories: Category[];
  product?: Product;
};

export function ProductForm({ categories, product }: ProductFormProps) {
  const action = product
    ? updateProductAction.bind(null, product.id)
    : createProductAction;

  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-4 rounded-md border border-stone-200 bg-white p-4">
      {state.message ? <Alert>{state.message}</Alert> : null}

      <label className="block text-sm text-stone-700">
        Name
        <input
          type="text"
          name="name"
          required
          defaultValue={product?.name ?? ""}
          className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2"
        />
        <FieldError messages={state.errors?.name} />
      </label>

      <label className="block text-sm text-stone-700">
        Category
        <select
          name="category_id"
          required
          defaultValue={product?.category_id ?? ""}
          className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2"
        >
          <option value="" disabled>
            Select a category
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <FieldError messages={state.errors?.category_id} />
      </label>

      <label className="block text-sm text-stone-700">
        Description
        <textarea
          name="description"
          rows={4}
          defaultValue={product?.description ?? ""}
          className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2"
        />
        <FieldError messages={state.errors?.description} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-stone-700">
          Price
          <input
            type="number"
            name="price"
            min="0"
            step="0.01"
            required
            defaultValue={product?.price ?? ""}
            className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2"
          />
          <FieldError messages={state.errors?.price} />
        </label>

        <label className="block text-sm text-stone-700">
          Rating
          <input
            type="number"
            name="rating"
            min="0"
            max="5"
            step="0.1"
            defaultValue={product?.rating ?? 0}
            className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2"
          />
          <FieldError messages={state.errors?.rating} />
        </label>
      </div>

      <label className="block text-sm text-stone-700">
        Image
        {product ? (
          <ProductImage
            src={product.image_url}
            alt={product.name}
            className="mt-2 h-24 w-24 rounded-md"
          />
        ) : null}
        <input
          type="file"
          name="image"
          accept="image/jpeg,image/png,image/webp,image/jpg"
          className="mt-2 w-full text-sm"
        />
        <FieldError messages={state.errors?.image} />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-stone-800 px-4 py-2 text-sm text-white hover:bg-stone-700 disabled:opacity-60"
      >
        {pending ? "Saving..." : product ? "Save changes" : "Create product"}
      </button>
    </form>
  );
}
