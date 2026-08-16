"use client";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-medium">Something went wrong</h1>
      <p className="text-sm text-stone-600">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="rounded-md border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50"
      >
        Try again
      </button>
    </div>
  );
}
