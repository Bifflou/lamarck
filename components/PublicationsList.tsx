"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Publication } from "@/lib/content";

const ALL = "Toutes";

/** Table des matières filtrable. Les thèmes proposés sont ceux qui ont au moins une publication. */
export function PublicationsList({ items }: { items: Publication[] }) {
  const [active, setActive] = useState<string>(ALL);
  const themes = useMemo(() => [...new Set(items.map((i) => i.theme))], [items]);
  const shown = active === ALL ? items : items.filter((i) => i.theme === active);

  return (
    <>
      <div role="group" aria-label="Filtrer par thème" className="flex flex-wrap gap-2">
        {[ALL, ...themes].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={t === active}
            onClick={() => setActive(t)}
            className={`h-10 rounded-full border px-4 t-small transition-colors ${
              t === active ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} publication{shown.length > 1 ? "s" : ""}
      </p>
      <ul key={active} className="apparait mt-12">
        {shown.map((p) => (
          <li key={p.slug} className="border-t border-line last:border-b">
            <Link
              href={`/publications/${p.slug}`}
              className="group grid gap-x-8 gap-y-3 py-9 md:grid-cols-12 md:items-baseline lg:py-11"
            >
              <span className="t-small text-muted md:col-span-3">
                {p.theme}
                <span className="block">{p.date}</span>
              </span>
              <span className="md:col-span-6">
                <span className="block text-[clamp(1.4rem,1.2rem+0.8vw,2rem)] font-medium leading-[1.16] tracking-[-0.022em] text-balance group-hover:text-accent">
                  {p.title}
                </span>
                <span className="mt-3 block max-w-[56ch] text-muted">{p.excerpt}</span>
              </span>
              <span className="t-small text-muted md:col-span-3 md:text-right">
                <span className="block text-ink">{p.author}</span>
                {p.authorRole}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
