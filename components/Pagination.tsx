import { withPage } from "@/lib/query";
import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  lastPage: number;
  total: number;
  from: number | null;
  to: number | null;
  filters: Record<string, string | undefined>;
};

export function Pagination({
  currentPage,
  lastPage,
  total,
  from,
  to,
  filters,
}: PaginationProps) {
  if (lastPage <= 1) {
    return (
      <p className="text-sm text-stone-500">
        Showing {total} {total === 1 ? "product" : "products"}
      </p>
    );
  }

  const pages = Array.from({ length: lastPage }, (_, index) => index + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-stone-600">
      <p>
        Showing {from ?? 0}-{to ?? 0} of {total}
      </p>
      <nav className="flex items-center gap-1">
        {currentPage > 1 ? (
          <Link
            href={withPage(filters, currentPage - 1)}
            scroll={false}
            className="rounded-md border border-stone-300 px-3 py-1.5 hover:bg-stone-50"
          >
            Previous
          </Link>
        ) : null}

        {pages.map((page) => (
          <Link
            key={page}
            href={withPage(filters, page)}
            scroll={false}
            className={
              page === currentPage
                ? "rounded-md bg-stone-800 px-3 py-1.5 text-white"
                : "rounded-md border border-stone-300 px-3 py-1.5 hover:bg-stone-50"
            }
          >
            {page}
          </Link>
        ))}

        {currentPage < lastPage ? (
          <Link
            href={withPage(filters, currentPage + 1)}
            scroll={false}
            className="rounded-md border border-stone-300 px-3 py-1.5 hover:bg-stone-50"
          >
            Next
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
