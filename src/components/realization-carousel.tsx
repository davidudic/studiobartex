"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LightboxModal } from "@/components/lightbox-gallery";
import type { ImageAsset } from "@/lib/site-data";

type RealizationCarouselProps = {
  images: ImageAsset[];
};

export function RealizationCarousel({ images }: RealizationCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const activeImage = images[activeIndex];

  useEffect(() => {
    if (lightboxIndex !== null || images.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [images.length, lightboxIndex]);

  if (!activeImage) {
    return null;
  }

  const previousIndex = (activeIndex - 1 + images.length) % images.length;
  const nextIndex = (activeIndex + 1) % images.length;

  return (
    <>
      <div className="mt-10 grid gap-5 lg:grid-cols-[0.28fr_0.72fr] lg:items-stretch">
        <div className="flex flex-col justify-between rounded-md border border-neutral-200 bg-neutral-50 p-5">
          <div>
            <p className="text-sm font-semibold uppercase text-stone-700">Realizace</p>
            <p className="mt-4 text-2xl font-semibold text-neutral-950">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="text-neutral-400"> / {String(images.length).padStart(2, "0")}</span>
            </p>
            <p className="mt-4 text-sm leading-6 text-neutral-600">{activeImage.alt}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button
              aria-label="Předchozí realizace"
              className="inline-flex size-10 items-center justify-center rounded-md border border-neutral-300 text-neutral-950 transition-colors hover:border-neutral-950"
              onClick={() => setActiveIndex(previousIndex)}
              type="button"
            >
              <ChevronLeft aria-hidden="true" size={18} />
            </button>
            <button
              aria-label="Další realizace"
              className="inline-flex size-10 items-center justify-center rounded-md border border-neutral-300 text-neutral-950 transition-colors hover:border-neutral-950"
              onClick={() => setActiveIndex(nextIndex)}
              type="button"
            >
              <ChevronRight aria-hidden="true" size={18} />
            </button>
            <Link
              className="ml-auto inline-flex h-10 items-center gap-2 rounded-md bg-neutral-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              href="/fotogalerie"
            >
              Galerie
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </div>

        <button
          aria-label={`Zobrazit realizaci: ${activeImage.alt}`}
          className="group relative aspect-[16/9] overflow-hidden rounded-md bg-neutral-200 text-left"
          onClick={() => setLightboxIndex(activeIndex)}
          type="button"
        >
          <Image
            alt={activeImage.alt}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            fill
            sizes="(min-width: 1024px) 72vw, 100vw"
            src={activeImage.src}
          />
          <span className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-md bg-white/90 text-neutral-950 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
            <Expand aria-hidden="true" size={18} />
          </span>
        </button>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {images.map((image, index) => (
          <button
            aria-current={index === activeIndex ? "true" : undefined}
            aria-label={`Zobrazit realizaci ${index + 1}: ${image.alt}`}
            className={`h-2.5 rounded-full transition-all ${
              index === activeIndex ? "w-8 bg-neutral-950" : "w-2.5 bg-neutral-300"
            }`}
            key={`${image.src}-${index}`}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>

      <LightboxModal
        activeIndex={lightboxIndex}
        images={images}
        onChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  );
}
