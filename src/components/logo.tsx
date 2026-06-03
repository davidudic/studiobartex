import Link from "next/link";
import { brand } from "@/lib/site-data";

export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3"
      aria-label="Studio Bartex - úvod"
    >
      <span className="grid h-10 w-10 place-items-center rounded-md border border-stone-300 bg-neutral-950 text-sm font-semibold text-white transition-colors group-hover:bg-stone-800">
        SB
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-base font-semibold text-neutral-950">{brand.name}</span>
        <span className="mt-1 hidden text-xs uppercase text-neutral-500 sm:block">
          {brand.claim}
        </span>
      </span>
    </Link>
  );
}
