import { cookies } from "next/headers";
import type { User } from "./types";

export const ACCESS_TOKEN_COOKIE = "access_token";
export const USER_COOKIE = "auth_user";
export const TOKEN_MAX_AGE = 60 * 60 * 24 * 15;

export async function getAccessToken(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(ACCESS_TOKEN_COOKIE)?.value;
}

export async function getCurrentUser(): Promise<User | null> {
  const store = await cookies();
  const raw = store.get(USER_COOKIE)?.value;

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export async function setSession(token: string, user: User): Promise<void> {
  const store = await cookies();
  const options = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: TOKEN_MAX_AGE,
  };

  store.set(ACCESS_TOKEN_COOKIE, token, options);
  store.set(USER_COOKIE, JSON.stringify(user), options);
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(ACCESS_TOKEN_COOKIE);
  store.delete(USER_COOKIE);
}
