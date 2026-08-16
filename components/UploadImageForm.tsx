"use client";

import { uploadProductImageAction } from "@/lib/actions/products";
import type { ActionState } from "@/lib/types";
import { useActionState } from "react";
import { Alert } from "./Alert";
import { FieldError } from "./FieldError";

const initialState: ActionState = {};

type UploadImageFormProps = {
  productId: number;
};

export function UploadImageForm({ productId }: UploadImageFormProps) {
  const action = uploadProductImageAction.bind(null, productId);
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-3">
      {state.message ? <Alert>{state.message}</Alert> : null}

      <label className="block text-sm text-stone-700">
        Replace image
        <input
          type="file"
          name="image"
          required
          accept="image/jpeg,image/png,image/webp,image/jpg"
          className="mt-1 w-full text-sm"
        />
        <FieldError messages={state.errors?.image} />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="rounded-md border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 disabled:opacity-60"
      >
        {pending ? "Uploading..." : "Upload image"}
      </button>
    </form>
  );
}
