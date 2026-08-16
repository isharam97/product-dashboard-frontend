export function firstParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export function buildQuery(
  params: Record<string, string | undefined | null>,
): string {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.set(key, value);
    }
  });

  return query.toString();
}

export function withPage(
  filters: Record<string, string | undefined>,
  page: number,
): string {
  const query = buildQuery({ ...filters, page: String(page) });
  return query ? `/products?${query}` : "/products";
}
