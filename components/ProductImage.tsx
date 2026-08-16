type ProductImageProps = {
  src: string | null;
  alt: string;
  className?: string;
};

export function ProductImage({ src, alt, className = "" }: ProductImageProps) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-stone-100 text-sm text-stone-500 ${className}`}
      >
        No image
      </div>
    );
  }

  return (
    // Laravel storage URLs are local; a plain img tag avoids remote image config issues.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={`object-cover ${className}`} />
  );
}
