"use server";

import { redirect } from "next/navigation";
import {
  createProductRequest,
  deleteProductRequest,
  updateProductRequest,
  uploadProductImageRequest,
} from "../api";
import { ApiError } from "../api-error";
import type { ActionState } from "../types";

function textValue(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

export async function createProductAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!formData.get("image") || !(formData.get("image") instanceof File) || (formData.get("image") as File).size === 0) {
    formData.delete("image");
  }

  try {
    const product = await createProductRequest(formData);
    redirect(`/products/${product.id}`);
  } catch (error) {
    if (error instanceof ApiError) {
      return { message: error.message, errors: error.errors };
    }

    throw error;
  }
}

export async function updateProductAction(
  productId: number,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const payload = {
    name: textValue(formData, "name"),
    category_id: Number(textValue(formData, "category_id")),
    description: textValue(formData, "description"),
    price: Number(textValue(formData, "price")),
    rating: Number(textValue(formData, "rating") || 0),
  };

  try {
    await updateProductRequest(productId, payload);

    const image = formData.get("image");
    if (image instanceof File && image.size > 0) {
      const imageData = new FormData();
      imageData.set("image", image);
      await uploadProductImageRequest(productId, imageData);
    }

    redirect(`/products/${productId}`);
  } catch (error) {
    if (error instanceof ApiError) {
      return { message: error.message, errors: error.errors };
    }

    throw error;
  }
}

export async function uploadProductImageAction(
  productId: number,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    await uploadProductImageRequest(productId, formData);
    redirect(`/products/${productId}`);
  } catch (error) {
    if (error instanceof ApiError) {
      return { message: error.message, errors: error.errors };
    }

    throw error;
  }
}

export async function deleteProductAction(productId: number): Promise<void> {
  await deleteProductRequest(productId);
  redirect("/products");
}
