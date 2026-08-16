import { logoutAction } from "@/lib/actions/auth";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";

export async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/products" className="text-base font-medium text-stone-800">
          Product Dashboard
        </Link>

        {user ? (
          <div className="flex items-center gap-4 text-sm text-stone-600">
            <span>{user.name}</span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="text-stone-700 underline decoration-stone-300 hover:text-stone-900"
              >
                Log out
              </button>
            </form>
          </div>
        ) : null}
      </div>
    </header>
  );
}
