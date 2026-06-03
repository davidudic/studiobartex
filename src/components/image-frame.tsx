import Image from "next/image";
import type { ImageAsset } from "@/lib/site-data";

type ImageFrameProps = {
  image: ImageAsset;
  className?: string;
  loading?: "eager" | "lazy";
  priority?: boolean;
  sizes?: string;
};

export function ImageFrame({
  image,
  className = "aspect-[4/3]",
  loading,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
}: ImageFrameProps) {
  return (
    <div className={`relative overflow-hidden rounded-md bg-neutral-200 ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover"
        sizes={sizes}
        loading={loading}
        priority={priority}
      />
    </div>
  );
}
