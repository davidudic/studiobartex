"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contact, navGroups, utilityNav } from "@/lib/site-data";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/92 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Hlavní navigace" className="hidden items-center gap-1 lg:flex">
          {navGroups.map((group) => (
            <div className="group relative" key={group.label}>
              <button className="h-10 rounded-md px-3 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100">
                {group.label}
              </button>
              <div className="pointer-events-none absolute left-0 top-full w-72 pt-3 opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100">
                <div className="rounded-md border border-neutral-200 bg-white p-2 shadow-xl shadow-black/10">
                  {group.items.map((item) => (
                    <Link
                      className="block rounded-md px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                      href={`/${item.slug}`}
                      key={item.slug}
                    >
                      <span className="block font-medium">{item.navLabel}</span>
                      <span className="mt-1 block text-xs text-neutral-500">{item.summary}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {utilityNav.map((item) => (
            <Link
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(pathname, item.href)
                  ? "bg-neutral-950 text-white"
                  : "text-neutral-800 hover:bg-neutral-100"
              }`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            className="inline-flex h-10 items-center gap-2 rounded-md border border-neutral-300 px-3 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-950"
            href={contact.phoneHref}
          >
            <Phone aria-hidden="true" size={16} />
            {contact.phone}
          </a>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-md border border-neutral-300 text-neutral-950 lg:hidden"
          type="button"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-neutral-200 bg-white lg:hidden">
          <nav aria-label="Mobilní navigace" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <div className="grid gap-4">
              {navGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-2 text-xs font-semibold uppercase text-neutral-500">
                    {group.label}
                  </p>
                  <div className="grid gap-1">
                    {group.items.map((item) => (
                      <Link
                        className="rounded-md px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
                        href={`/${item.slug}`}
                        key={item.slug}
                        onClick={() => setOpen(false)}
                      >
                        {item.navLabel}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div className="grid gap-1 border-t border-neutral-200 pt-4">
                {utilityNav.map((item) => (
                  <Link
                    className="rounded-md px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
                    href={item.href}
                    key={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <a
                className="inline-flex items-center justify-center gap-2 rounded-md bg-neutral-950 px-4 py-3 text-sm font-semibold text-white"
                href={contact.phoneHref}
              >
                <Phone aria-hidden="true" size={16} />
                {contact.phone}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
