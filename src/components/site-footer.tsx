import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { contact, navGroups, utilityNav } from "@/lib/site-data";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_2fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-md text-sm leading-6 text-neutral-600">
            Zakázková výroba kuchyní, koupelen, nábytku, pergol, teras, plotů a bran.
            Působíme v Liberci a přijímáme projekty po celé České republice.
          </p>
          <div className="mt-6 grid gap-2 text-sm">
            <a className="inline-flex items-center gap-2 text-neutral-900" href={contact.phoneHref}>
              <Phone aria-hidden="true" size={16} />
              {contact.phone}
            </a>
            <a className="inline-flex items-center gap-2 text-neutral-900" href={contact.emailHref}>
              <Mail aria-hidden="true" size={16} />
              {contact.email}
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {navGroups.map((group) => (
            <div key={group.label}>
              <h2 className="text-sm font-semibold text-neutral-950">{group.label}</h2>
              <div className="mt-4 grid gap-2">
                {group.items.map((item) => (
                  <Link
                    className="text-sm text-neutral-600 transition-colors hover:text-neutral-950"
                    href={`/${item.slug}`}
                    key={item.slug}
                  >
                    {item.navLabel}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div>
            <h2 className="text-sm font-semibold text-neutral-950">Web</h2>
            <div className="mt-4 grid gap-2">
              {utilityNav.map((item) => (
                <Link
                  className="text-sm text-neutral-600 transition-colors hover:text-neutral-950"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Studio Bartex. Všechna práva vyhrazena.</p>
          <p>{contact.area}</p>
        </div>
      </div>
    </footer>
  );
}
