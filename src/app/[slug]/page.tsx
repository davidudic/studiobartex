import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { LightboxGallery, LightboxImage } from "@/components/lightbox-gallery";
import { SectionHeading } from "@/components/section-heading";
import { StructuredData } from "@/components/structured-data";
import {
  allPublicSlugs,
  baseUrl,
  brand,
  contact,
  galleryImages,
  getKitchenStylePage,
  getService,
  getStandalonePage,
  imageUrl,
  mainServices,
  processSteps,
  serviceArea,
} from "@/lib/site-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allPublicSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  const kitchenStylePage = getKitchenStylePage(slug);
  const page = getStandalonePage(slug);

  if (!service && !kitchenStylePage && !page) {
    return {};
  }

  const title = service?.seoTitle ?? kitchenStylePage?.seoTitle ?? page?.seoTitle ?? "Studio Bartex";
  const description = service?.seoDescription ?? kitchenStylePage?.seoDescription ?? page?.seoDescription;
  const pageImage = service?.image ?? kitchenStylePage?.image ?? getStandalonePageImage(slug);
  const url = `${baseUrl}/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | Studio Bartex`,
      description,
      url,
      images: [
        {
          url: pageImage.src,
          alt: pageImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Studio Bartex`,
      description,
      images: [pageImage.src],
    },
  };
}

export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  const kitchenStylePage = getKitchenStylePage(slug);

  if (service) {
    return <ServicePage service={service} />;
  }

  if (kitchenStylePage) {
    return <KitchenStylePageView page={kitchenStylePage} />;
  }

  if (slug === "fotogalerie") {
    return <GalleryPage />;
  }

  if (slug === "sluzby") {
    return <ProcessPage />;
  }

  if (slug === "kontakt") {
    return <ContactPage />;
  }

  notFound();
}

function ServicePage({ service }: { service: NonNullable<ReturnType<typeof getService>> }) {
  const Icon = service.icon;
  const offeringImages = service.offerings.map((offering) => offering.image);
  const offeringGridClass = service.offerings.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  const offeringImageSizes =
    service.offerings.length === 3
      ? "(min-width: 1024px) 33vw, 100vw"
      : "(min-width: 1024px) 50vw, 100vw";

  return (
    <>
      <StructuredData data={getServiceStructuredData(service)} />
      <section className="relative min-h-[520px] overflow-hidden bg-neutral-950 text-white">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          className="object-cover"
          loading="eager"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82),rgba(0,0,0,0.5)_48%,rgba(0,0,0,0.18))]" />
        <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-end px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase text-stone-200">
              <Icon aria-hidden="true" size={18} />
              {service.category === "interior" ? "Interiér na míru" : "Exteriér na míru"}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.12] sm:text-5xl">{service.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-200">
              {service.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-stone-100"
                href="/kontakt"
              >
                Poptat {service.navLabel.toLowerCase()}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <a
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/40 px-5 text-sm font-semibold text-white transition-colors hover:border-white"
                href={contact.phoneHref}
              >
                <Phone aria-hidden="true" size={16} />
                {contact.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase text-stone-700">Možnosti řešení</p>
            <h2 className="mt-3 text-3xl font-semibold text-neutral-950 sm:text-4xl">
              V nabídce najdete
            </h2>
            <p className="mt-4 text-base leading-7 text-neutral-600">{service.summary}</p>
          </div>

          <div className={`mt-12 grid gap-x-8 gap-y-14 border-y border-neutral-200 py-12 ${offeringGridClass}`}>
            {service.offerings.map((offering, index) => (
              <article key={offering.title}>
                <LightboxImage
                  image={offering.image}
                  images={offeringImages}
                  index={index}
                  className="aspect-[16/10]"
                  sizes={offeringImageSizes}
                />
                <div className="mt-7">
                  <h3 className="text-2xl font-semibold text-neutral-950">{offering.title}</h3>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">
                    {offering.text}
                  </p>
                  <ul className="mt-7 space-y-3 border-t border-neutral-200 pt-5">
                    {offering.points.map((point) => (
                      <li
                        className="flex gap-3 text-sm font-semibold leading-6 text-neutral-800"
                        key={point}
                      >
                        <ChevronRight
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-stone-700"
                          size={16}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {offering.href ? (
                    <Link
                      className="mt-6 inline-flex h-11 items-center gap-2 rounded-md border border-neutral-300 px-4 text-sm font-semibold text-neutral-950 transition-colors hover:border-neutral-950"
                      href={offering.href}
                    >
                      Více o řešení
                      <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Ukázky"
            title={`Vybrané realizace: ${service.navLabel}`}
            text="Konkrétní ukázky detailu, materiálů a hotového osazení. Podle podobných realizací se nejlépe ladí zadání nové zakázky."
          />
          <LightboxGallery images={service.gallery} layout="service" />
        </div>
      </section>

      <ContactBand serviceName={service.navLabel} />
    </>
  );
}

function KitchenStylePageView({ page }: { page: NonNullable<ReturnType<typeof getKitchenStylePage>> }) {
  return (
    <>
      <StructuredData
        data={getPageStructuredData({
          slug: page.slug,
          type: "WebPage",
          title: page.title,
          description: page.seoDescription,
          image: page.image,
        })}
      />
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        text={page.description}
        image={page.image}
      />

      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Detail řešení" title={page.summary} />
            <div className="mt-8">
              <Link
                className="inline-flex h-11 items-center gap-2 rounded-md border border-neutral-300 px-4 text-sm font-semibold text-neutral-950 transition-colors hover:border-neutral-950"
                href="/kuchyne"
              >
                Zpět na kuchyně
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {page.bullets.map((item, index) => (
              <div className="rounded-md border border-neutral-200 bg-white p-4" key={item}>
                <span className="text-xs font-semibold uppercase text-stone-600">
                  0{index + 1}
                </span>
                <p className="mt-3 text-sm leading-6 text-neutral-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Fotky realizací"
            title={`Ukázky: ${page.navLabel}`}
            text="Konkrétní záběry hotových kuchyní, detailů, úložných míst a pracovních ploch."
          />
          <div className="mt-10">
            <LightboxGallery images={page.gallery} layout="gallery" />
          </div>
        </div>
      </section>

      <ContactBand serviceName={page.navLabel} />
    </>
  );
}

function GalleryPage() {
  const image = galleryImages[0];

  return (
    <>
      <StructuredData
        data={getPageStructuredData({
          slug: "fotogalerie",
          type: "CollectionPage",
          title: "Ukázky práce Studio Bartex",
          description:
            "Výběr dokončených zakázek Studio Bartex z interiéru i exteriéru.",
          image,
        })}
      />
      <PageHero
        eyebrow="Realizace"
        title="Ukázky práce Studio Bartex"
        text="Výběr dokončených zakázek z interiéru i exteriéru. Kuchyně, koupelny, nábytek, pergoly, terasy, ploty a brány na jednom místě."
        image={image}
      />
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <LightboxGallery images={galleryImages} layout="gallery" />
        </div>
      </section>
      <ContactBand serviceName="realizaci" />
    </>
  );
}

function ProcessPage() {
  const image = galleryImages[3];

  return (
    <>
      <StructuredData
        data={getPageStructuredData({
          slug: "sluzby",
          type: "WebPage",
          title: "Od prvního nápadu po hotovou montáž",
          description:
            "Proces spolupráce Studio Bartex od konzultace a zaměření po návrh, výrobu a montáž.",
          image,
        })}
      />
      <PageHero
        eyebrow="Proces"
        title="Od prvního nápadu po hotovou montáž"
        text="Zakázku vedeme tak, aby zákazník věděl, co se bude dít, kolik variant dostane a kde se rozhoduje o materiálech nebo detailech."
        image={image}
      />
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-3">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div className="rounded-md border border-neutral-200 bg-white p-6" key={step.title}>
                  <div className="flex items-center justify-between">
                    <Icon aria-hidden="true" className="text-stone-700" size={24} />
                    <span className="text-sm text-neutral-500">0{index + 1}</span>
                  </div>
                  <h2 className="mt-8 text-2xl font-semibold text-neutral-950">{step.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-neutral-600">{step.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {mainServices.map((service) => (
              <Link
                className="group rounded-md border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-950"
                href={`/${service.slug}`}
                key={service.slug}
              >
                <p className="text-sm font-semibold uppercase text-stone-700">{service.navLabel}</p>
                <p className="mt-3 text-sm leading-6 text-neutral-600">{service.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const image = galleryImages[1];

  return (
    <>
      <StructuredData
        data={getPageStructuredData({
          slug: "kontakt",
          type: "ContactPage",
          title: "Kontakt Studio Bartex",
          description:
            "Kontakt pro poptávku zakázkové výroby kuchyní, nábytku, pergol, teras, plotů a bran.",
          image,
        })}
      />
      <PageHero
        eyebrow="Kontakt"
        title="Napište nebo zavolejte"
        text="Pošlete představu, fotky prostoru nebo rozměry. Ozveme se zpět a domluvíme další krok."
        image={image}
      />
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Studio Bartex"
              title="Kontakt pro poptávku"
              text="Formulář pošle zprávu přímo na hlavní e-mail. Telefon a e-mail zůstávají viditelné pro rychlý kontakt."
            />
            <div className="mt-8 grid gap-3 text-neutral-900">
              <a
                className="inline-flex items-center gap-3 rounded-md border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-950"
                href={contact.phoneHref}
              >
                <Phone aria-hidden="true" size={18} />
                {contact.phone}
              </a>
              <a
                className="inline-flex items-center gap-3 rounded-md border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-950"
                href={contact.emailHref}
              >
                <Mail aria-hidden="true" size={18} />
                {contact.email}
              </a>
            </div>
          </div>
          <div className="rounded-md border border-neutral-200 bg-white p-5 sm:p-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function getStandalonePageImage(slug: string) {
  if (slug === "kontakt") {
    return galleryImages[1];
  }

  if (slug === "sluzby") {
    return galleryImages[3];
  }

  return galleryImages[0];
}

function getAreaServedData() {
  return serviceArea.map((area) => ({
    "@type": area === "Česká republika" ? "Country" : "AdministrativeArea",
    name: area,
  }));
}

function getBreadcrumbData(name: string, url: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Studio Bartex",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: url,
      },
    ],
  };
}

function getProviderData() {
  return {
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#business`,
    name: brand.name,
    url: baseUrl,
    telephone: contact.phone,
    email: contact.email,
    areaServed: getAreaServedData(),
  };
}

function getServiceStructuredData(service: NonNullable<ReturnType<typeof getService>>) {
  const url = `${baseUrl}/${service.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbData(service.title, url),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        serviceType: service.navLabel,
        description: service.seoDescription,
        url,
        image: imageUrl(service.image),
        provider: getProviderData(),
        areaServed: getAreaServedData(),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Možnosti služby ${service.navLabel}`,
          itemListElement: service.offerings.map((offering) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: offering.title,
              description: offering.text,
              image: imageUrl(offering.image),
            },
          })),
        },
      },
    ],
  };
}

function getPageStructuredData({
  slug,
  type,
  title,
  description,
  image,
}: {
  slug: string;
  type: "CollectionPage" | "ContactPage" | "WebPage";
  title: string;
  description: string;
  image: { src: string; alt: string };
}) {
  const url = `${baseUrl}/${slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbData(title, url),
      {
        "@type": type,
        "@id": `${url}#webpage`,
        name: title,
        description,
        url,
        image: imageUrl(image),
        isPartOf: {
          "@id": `${baseUrl}/#website`,
        },
        publisher: getProviderData(),
      },
    ],
  };
}

function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: { src: string; alt: string };
}) {
  return (
    <section className="relative min-h-[440px] overflow-hidden bg-neutral-950 text-white">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover"
        loading="eager"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82),rgba(0,0,0,0.46)_52%,rgba(0,0,0,0.16))]" />
      <div className="relative mx-auto flex min-h-[440px] max-w-7xl flex-col justify-end px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase text-stone-200">{eyebrow}</p>
          <h1 className="text-4xl font-semibold leading-[1.12] sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-200">{text}</p>
        </div>
      </div>
    </section>
  );
}

function ContactBand({ serviceName }: { serviceName: string }) {
  return (
    <section className="bg-neutral-950 px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase text-stone-300">Poptávka</p>
          <h2 className="mt-3 text-3xl font-semibold">Máte zájem o {serviceName.toLowerCase()}?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-300">
            Pošlete nám základní představu, rozměry nebo fotky prostoru. Domluvíme další krok a
            doporučíme vhodné řešení.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-stone-100"
            href="/kontakt"
          >
            Napsat poptávku
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <a
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/40 px-5 text-sm font-semibold text-white transition-colors hover:border-white"
            href={contact.phoneHref}
          >
            <Phone aria-hidden="true" size={16} />
            {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
