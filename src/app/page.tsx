import type { Metadata } from "next";
import { ArrowRight, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ImageFrame } from "@/components/image-frame";
import { RealizationCarousel } from "@/components/realization-carousel";
import { SectionHeading } from "@/components/section-heading";
import { StructuredData } from "@/components/structured-data";
import {
  baseUrl,
  brand,
  businessDescription,
  contact,
  galleryImages,
  imageUrl,
  mainServices,
  processSteps,
  serviceArea,
  services,
} from "@/lib/site-data";

const heroImage = {
  src: "/images/projects/kitchen-modern-01.webp",
  alt: "Realizovaná kuchyně Studio Bartex",
};

const homeCarouselImages = galleryImages.filter((image) => image.src !== heroImage.src);

const homeTitle = "Zakázková výroba kuchyní, nábytku a exteriérů";
const homeDescription =
  "Kuchyně, koupelny, nábytek, pergoly, terasy, ploty a brány na míru. Studio Bartex řeší návrh, výrobu i montáž pro Liberec a celou ČR.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: `${homeTitle} | Studio Bartex`,
    description: homeDescription,
    url: baseUrl,
    images: [
      {
        url: heroImage.src,
        width: 1920,
        height: 1440,
        alt: heroImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${homeTitle} | Studio Bartex`,
    description: homeDescription,
    images: [heroImage.src],
  },
};

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#business`,
      name: brand.name,
      url: baseUrl,
      description: businessDescription,
      telephone: contact.phone,
      email: contact.email,
      image: `${baseUrl}${heroImage.src}`,
      areaServed: serviceArea.map((area) => ({
        "@type": area === "Česká republika" ? "Country" : "AdministrativeArea",
        name: area,
      })),
      makesOffer: mainServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${baseUrl}/${service.slug}`,
          image: imageUrl(service.image),
        },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: brand.name,
      url: baseUrl,
      description: businessDescription,
      inLanguage: "cs-CZ",
      publisher: {
        "@id": `${baseUrl}/#business`,
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <StructuredData data={homeStructuredData} />
      <section className="relative min-h-[calc(100svh-72px)] overflow-hidden bg-neutral-950 text-white">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          className="object-cover"
          loading="eager"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82),rgba(0,0,0,0.52)_44%,rgba(0,0,0,0.18))]" />
        <div className="relative mx-auto flex min-h-[calc(100svh-72px)] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase text-stone-200">
              Zakázková výroba - Liberec a celá ČR
            </p>
            <h1 className="text-4xl font-semibold leading-[1.12] sm:text-5xl lg:text-6xl">
              Poctivá zakázková výroba pro domov, který má fungovat každý den
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-200">
              Kuchyně, koupelny, nábytek, pergoly, terasy, ploty a brány navrhujeme
              podle reálného prostoru. Žádná univerzální sestava, ale přesné řešení
              vyrobené a namontované pro váš dům.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-stone-100"
                href="/kontakt"
              >
                Nezávazně poptat
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/40 px-5 text-sm font-semibold text-white transition-colors hover:border-white"
                href="/fotogalerie"
              >
                Prohlédnout realizace
              </Link>
            </div>
          </div>

          <div className="mt-12 grid max-w-4xl gap-3 border-t border-white/20 pt-6 text-sm text-neutral-200 sm:grid-cols-3">
            <div>
              <strong className="block text-xl text-white">2-3 návrhy</strong>
              varianty podle prostoru a rozpočtu
            </div>
            <div>
              <strong className="block text-xl text-white">Na míru</strong>
              zaměření, výroba i montáž
            </div>
            <div>
              <strong className="block text-xl text-white">Interiér i exteriér</strong>
              jedna firma pro hlavní části domu
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Služby"
            title="Od kuchyně po pergolu, vždy podle konkrétního prostoru"
            text="Na webu najdete celý rozsah práce: interiér, úložné prostory i venkovní konstrukce. Každá služba má vlastní ukázky, aby bylo hned vidět, co umíme dodat."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {mainServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  className="group overflow-hidden rounded-md border border-neutral-200 bg-white transition-colors hover:border-neutral-950"
                  href={`/${service.slug}`}
                  key={service.slug}
                >
                  <ImageFrame
                    image={service.image}
                    className="aspect-[4/3] rounded-none"
                    loading={service.image.src === heroImage.src ? "eager" : undefined}
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <Icon aria-hidden="true" className="text-stone-700" size={24} />
                      <ArrowRight
                        aria-hidden="true"
                        className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-neutral-950"
                        size={18}
                      />
                    </div>
                    <h2 className="mt-7 text-2xl font-semibold text-neutral-950">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-neutral-600">{service.summary}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Realizace"
            title="Nejdřív ukázky práce, potom detaily zakázky"
            text="Výběr realizací ukazuje styl práce napříč kuchyněmi, koupelnami, nábytkem i exteriéry. Každá ukázka pomáhá sladit zadání, materiály a očekávaný detail nové zakázky."
          />
          <RealizationCarousel images={homeCarouselImages} />
        </div>
      </section>

      <section className="bg-neutral-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Proces"
            title="Jednoduchý postup bez zbytečné nejistoty"
            text="Zakázková výroba potřebuje dobré zaměření, promyšlený návrh a pečlivou montáž. To jsou tři body, kolem kterých je postavená celá spolupráce."
            invert
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div className="rounded-md border border-white/12 p-6" key={step.title}>
                  <div className="flex items-center justify-between">
                    <Icon aria-hidden="true" className="text-stone-300" size={24} />
                    <span className="text-sm text-neutral-400">0{index + 1}</span>
                  </div>
                  <h2 className="mt-8 text-2xl font-semibold text-white">{step.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-neutral-300">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Kontakt"
              title="Pošlete rozměry, fotku prostoru nebo jen první představu"
              text="Ozveme se zpět a domluvíme, jestli dává větší smysl konzultace, zaměření nebo rovnou návrh variant."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-neutral-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                href={contact.phoneHref}
              >
                <Phone aria-hidden="true" size={16} />
                {contact.phone}
              </a>
              <a
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-neutral-300 px-5 text-sm font-semibold text-neutral-950 transition-colors hover:border-neutral-950"
                href={contact.emailHref}
              >
                <Mail aria-hidden="true" size={16} />
                {contact.email}
              </a>
            </div>
          </div>
          <div className="grid gap-3 rounded-md border border-neutral-200 bg-white p-5">
            <h2 className="text-xl font-semibold text-neutral-950">Rychlý rozsah</h2>
            <div className="grid gap-2 text-sm text-neutral-600">
              {services.slice(0, 6).map((service) => (
                <Link
                  className="flex items-center justify-between rounded-md bg-neutral-50 px-3 py-2 transition-colors hover:bg-neutral-100"
                  href={`/${service.slug}`}
                  key={service.slug}
                >
                  {service.navLabel}
                  <ArrowRight aria-hidden="true" size={14} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
