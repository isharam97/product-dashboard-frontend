import { LoginForm } from "@/components/LoginForm";
import { firstParam } from "@/lib/query";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in",
};

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-md pt-8">
      <h1 className="mb-2 text-2xl font-medium">Sign in</h1>
      <p className="mb-6 text-sm text-stone-600">
        Use your account to open the product dashboard.
      </p>
      <div className="rounded-md border border-stone-200 bg-white p-5">
        <LoginForm
          from={firstParam(params.from)}
          reason={firstParam(params.reason)}
        />
      </div>
    </div>
  );
}
