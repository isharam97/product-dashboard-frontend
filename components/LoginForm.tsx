"use client";

import { loginAction } from "@/lib/actions/auth";
import type { ActionState } from "@/lib/types";
import { useActionState } from "react";
import { Alert } from "./Alert";
import { FieldError } from "./FieldError";

const initialState: ActionState = {};

type LoginFormProps = {
  from?: string;
  reason?: string;
};

export function LoginForm({ from, reason }: LoginFormProps) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {reason === "unauthorized" ? (
        <Alert tone="info">Please log in to continue.</Alert>
      ) : null}

      {state.message ? <Alert>{state.message}</Alert> : null}

      <input type="hidden" name="from" value={from || "/products"} />

      <label className="block text-sm text-stone-700">
        Email
        <input
          type="email"
          name="email"
          required
          defaultValue="admin@example.com"
          className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2"
        />
        <FieldError messages={state.errors?.email} />
      </label>

      <label className="block text-sm text-stone-700">
        Password
        <input
          type="password"
          name="password"
          required
          className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2"
        />
        <FieldError messages={state.errors?.password} />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-stone-800 px-4 py-2 text-sm text-white hover:bg-stone-700 disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
