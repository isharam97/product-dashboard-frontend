import { cache } from "react";
import { redirect } from "next/navigation";
import { ApiError } from "./api-error";
import { getAccessToken } from "./auth";
import type { ApiSuccess, Category, Paginated, Product, User } from "./types";

const API_URL = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000/api";

async function apiFetch(
  path: string,
  init: RequestInit = {},
  requireAuth = true,
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");

  if (requireAuth) {
    const token = await getAccessToken();

    if (!token) {
      redirect("/login?reason=unauthorized");
    }

    headers.set("Authorization", `Bearer ${token}`);
  }

  const isFormData = init.body instanceof FormData;

  if (!isFormData && init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  if (requireAuth && response.status === 401) {
    redirect("/auth/expired");
  }

  return response;
}

async function parseBody<T>(response: Response): Promise<T> {
  const body = (await response.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
    errors?: Record<string, string[]>;
  } & T;

  if (!response.ok) {
    throw new ApiError(
      response.status,
      body?.message ?? "Something went wrong.",
      body?.errors,
    );
  }

  return body;
}

export async function loginRequest(
  email: string,
  password: string,
): Promise<ApiSuccess<{ user: User; access_token: string }>> {
  const response = await apiFetch(
    "/login",
    {
      method: "POST",
      body: JSON.stringify({ email, password }),
    },
    false,
  );

  return parseBody(response);
}

export async function logoutRequest(): Promise<void> {
  const response = await apiFetch("/logout", { method: "POST" });

  if (!response.ok && response.status !== 401) {
    await parseBody(response);
  }
}

export async function getProducts(
  query: string,
): Promise<Paginated<Product>> {
  const path = query ? `/products?${query}` : "/products";
  const response = await apiFetch(path);
  return parseBody(response);
}

export const getProduct = cache(async (id: string): Promise<Product> => {
  const response = await apiFetch(`/products/${id}`);
  const body = await parseBody<ApiSuccess<Product>>(response);
  return body.data;
});

export const getCategories = cache(async (): Promise<Category[]> => {
  const response = await apiFetch("/categories");
  const body = await parseBody<ApiSuccess<Category[]>>(response);
  return body.data;
});

export async function createProductRequest(
  formData: FormData,
): Promise<Product> {
  const response = await apiFetch("/products", {
    method: "POST",
    body: formData,
  });
  const body = await parseBody<ApiSuccess<Product>>(response);
  return body.data;
}

export async function updateProductRequest(
  id: number,
  payload: Record<string, string | number>,
): Promise<Product> {
  const response = await apiFetch(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  const body = await parseBody<ApiSuccess<Product>>(response);
  return body.data;
}

export async function uploadProductImageRequest(
  id: number,
  formData: FormData,
): Promise<Product> {
  const response = await apiFetch(`/products/${id}/image`, {
    method: "POST",
    body: formData,
  });
  const body = await parseBody<ApiSuccess<Product>>(response);
  return body.data;
}

export async function deleteProductRequest(id: number): Promise<void> {
  const response = await apiFetch(`/products/${id}`, { method: "DELETE" });
  await parseBody(response);
}
