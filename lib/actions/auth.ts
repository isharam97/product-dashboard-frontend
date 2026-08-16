"use server";

import { redirect } from "next/navigation";
import { loginRequest, logoutRequest } from "../api";
import { ApiError } from "../api-error";
import { clearSession, setSession } from "../auth";
import type { ActionState } from "../types";

export async function loginAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const from = String(formData.get("from") ?? "/products");

  try {
    const result = await loginRequest(email, password);
    await setSession(result.data.access_token, result.data.user);
  } catch (error) {
    if (error instanceof ApiError) {
      return { message: error.message, errors: error.errors };
    }

    return { message: "Unable to sign in. Please try again." };
  }

  const nextPath = from.startsWith("/") && !from.startsWith("//") ? from : "/products";
  redirect(nextPath === "/login" ? "/products" : nextPath);
}

export async function logoutAction(): Promise<void> {
  try {
    await logoutRequest();
  } catch {
    // Always clear the local session, even if the API call fails.
  }

  await clearSession();
  redirect("/login");
}
