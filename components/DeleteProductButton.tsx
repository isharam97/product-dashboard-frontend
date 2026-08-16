"use client";

import { deleteProductAction } from "@/lib/actions/products";

type DeleteProductButtonProps = {
  productId: number;
};

export function DeleteProductButton({ productId }: DeleteProductButtonProps) {
  return (
    <form
      action={deleteProductAction.bind(null, productId)}
      onSubmit={(event) => {
        if (!confirm("Delete this product? This cannot be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="rounded-md border border-red-200 px-4 py-2 text-sm text-red-700 hover:bg-red-50"
      >
        Delete
      </button>
    </form>
  );
}
