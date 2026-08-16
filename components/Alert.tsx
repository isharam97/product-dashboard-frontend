type AlertProps = {
  tone?: "error" | "info";
  children: React.ReactNode;
};

export function Alert({ tone = "error", children }: AlertProps) {
  const classes =
    tone === "info"
      ? "border-stone-300 bg-stone-100 text-stone-700"
      : "border-red-200 bg-red-50 text-red-800";

  return (
    <div className={`rounded-md border px-3 py-2 text-sm ${classes}`}>
      {children}
    </div>
  );
}
