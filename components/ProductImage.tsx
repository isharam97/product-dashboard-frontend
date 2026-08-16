import Image from "next/image";

type ProductImageProps = {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
};

export function ProductImage({
  src,
  alt,
  className = "",
  sizes = "96px",
}: ProductImageProps) {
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
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
    </div>
  );
}
