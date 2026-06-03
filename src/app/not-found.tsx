import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-background px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase text-stone-700">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-neutral-950">Stránka neexistuje</h1>
        <p className="mt-4 text-base leading-7 text-neutral-600">
          Požadovanou stránku jsme nenašli. Pokračujte na úvod nebo nás kontaktujte.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            className="inline-flex h-12 items-center justify-center rounded-md bg-neutral-950 px-5 text-sm font-semibold text-white"
            href="/"
          >
            Zpět na úvod
          </Link>
          <Link
            className="inline-flex h-12 items-center justify-center rounded-md border border-neutral-300 px-5 text-sm font-semibold text-neutral-950"
            href="/kontakt"
          >
            Kontakt
          </Link>
        </div>
      </div>
    </section>
  );
}
