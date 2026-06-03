"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import type { ImageAsset } from "@/lib/site-data";

type LightboxModalProps = {
  activeIndex: number | null;
  images: ImageAsset[];
  onChange: (index: number) => void;
  onClose: () => void;
};

type LightboxImageProps = {
  image: ImageAsset;
  images?: ImageAsset[];
  index?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

type LightboxGalleryProps = {
  images: ImageAsset[];
  layout?: "service" | "gallery" | "uniform";
  sizes?: string;
};

function getFrameClass(layout: NonNullable<LightboxGalleryProps["layout"]>, index: number) {
  if (layout === "service" && index === 0) {
    return "aspect-[4/3] sm:col-span-2 lg:row-span-2";
  }

  if (layout === "gallery" && index % 5 === 0) {
    return "aspect-[4/3] lg:row-span-2 lg:aspect-[4/5]";
  }

  return "aspect-[4/3]";
}

function getGridClass(layout: NonNullable<LightboxGalleryProps["layout"]>) {
  if (layout === "service") {
    return "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4";
  }

  if (layout === "gallery") {
    return "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";
  }

  return "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";
}

export function LightboxImage({
  image,
  images,
  index = 0,
  className = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
}: LightboxImageProps) {
  const galleryImages = images?.length ? images : [image];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <button
        aria-label={`Zobrazit fotku: ${image.alt}`}
        className={`group relative block w-full overflow-hidden rounded-md bg-neutral-200 text-left ${className}`}
        onClick={() => setActiveIndex(index)}
        type="button"
      >
        <Image
          alt={image.alt}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          fill
          priority={priority}
          sizes={sizes}
          src={image.src}
        />
        <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-md bg-white/90 text-neutral-950 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
          <Expand aria-hidden="true" size={17} />
        </span>
      </button>
      <LightboxModal
        activeIndex={activeIndex}
        images={galleryImages}
        onChange={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </>
  );
}

export function LightboxGallery({
  images,
  layout = "uniform",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: LightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className={getGridClass(layout)}>
        {images.map((image, index) => (
          <button
            aria-label={`Zobrazit realizaci: ${image.alt}`}
            className={`group relative block w-full overflow-hidden rounded-md bg-neutral-200 text-left ${getFrameClass(
              layout,
              index,
            )}`}
            key={`${image.src}-${index}`}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <Image
              alt={image.alt}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              fill
              loading={index === 0 ? "eager" : undefined}
              sizes={
                layout === "service" && index === 0
                  ? "(min-width: 1024px) 50vw, 100vw"
                  : sizes
              }
              src={image.src}
            />
            <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-md bg-white/90 text-neutral-950 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
              <Expand aria-hidden="true" size={17} />
            </span>
          </button>
        ))}
      </div>
      <LightboxModal
        activeIndex={activeIndex}
        images={images}
        onChange={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </>
  );
}

export function LightboxModal({ activeIndex, images, onChange, onClose }: LightboxModalProps) {
  const isOpen = activeIndex !== null;
  const image = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft") {
        onChange((activeIndex - 1 + images.length) % images.length);
      }

      if (event.key === "ArrowRight") {
        onChange((activeIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, images.length, isOpen, onChange, onClose]);

  if (!isOpen || !image) {
    return null;
  }

  const previousIndex = (activeIndex - 1 + images.length) % images.length;
  const nextIndex = (activeIndex + 1) % images.length;

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col bg-neutral-950/95 text-white"
      role="dialog"
    >
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4 sm:px-6">
        <p className="min-w-0 truncate text-sm text-neutral-200">{image.alt}</p>
        <button
          aria-label="Zavřít galerii"
          className="inline-flex size-10 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-white"
          onClick={onClose}
          type="button"
        >
          <X aria-hidden="true" size={20} />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 py-5 sm:px-16">
        {images.length > 1 ? (
          <>
            <button
              aria-label="Předchozí fotka"
              className="absolute left-3 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md border border-white/20 bg-neutral-950/60 text-white transition-colors hover:border-white sm:left-5"
              onClick={() => onChange(previousIndex)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" size={24} />
            </button>
            <button
              aria-label="Další fotka"
              className="absolute right-3 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md border border-white/20 bg-neutral-950/60 text-white transition-colors hover:border-white sm:right-5"
              onClick={() => onChange(nextIndex)}
              type="button"
            >
              <ChevronRight aria-hidden="true" size={24} />
            </button>
          </>
        ) : null}

        <div className="relative h-full max-h-[78vh] w-full max-w-6xl">
          <Image
            alt={image.alt}
            className="object-contain"
            fill
            priority
            sizes="100vw"
            src={image.src}
          />
        </div>
      </div>

      <div className="flex h-12 items-center justify-center border-t border-white/10 px-4 text-sm text-neutral-300">
        {activeIndex + 1} / {images.length}
      </div>
    </div>
  );
}
