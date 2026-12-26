import Link from "next/link";
import { ArrowUpRight, LinkedinLogo } from "@phosphor-icons/react/ssr";
import { LamarckLogo } from "./LamarckLogo";
import { BCorpLogo } from "./BCorpLogo";
import { contact, contactLabel, keystone, nav, offices, poles } from "@/lib/content";

export function Footer() {
  const lien = "text-on-print-muted transition-colors hover:text-on-print";
  return (
    <footer className="print on-print">
      <div className="wrap pb-10 pt-[clamp(4rem,8vw,7rem)]">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="min-w-0 lg:col-span-6">
            <a
              href={`mailto:${contact.email}`}
              className="link-u block break-words text-[clamp(1.5rem,1.1rem+1.9vw,2.75rem)] font-medium leading-tight tracking-[-0.03em]"
            >
              {contact.email}
            </a>
            <p className="mt-4 text-on-print-muted">{contact.address.join(", ")}</p>
            <Link href="/contact" className="btn btn-light mt-8">
              {contactLabel}
            </Link>
          </div>

          <nav aria-label="Pied de page" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="font-medium">Groupe</p>
              <ul className="mt-4 space-y-2.5">
                {[...nav.filter((n) => n.href !== "/expertises"), { href: "/contact", label: "Contact" }].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={lien}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-medium">Expertises</p>
              <ul className="mt-4 space-y-2.5">
                {poles.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/expertises/${p.slug}`} className={lien}>
                      {p.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={keystone.url} target="_blank" rel="noreferrer" className={`${lien} inline-flex items-center gap-1.5`}>
                    Keystone
                    <ArrowUpRight size={15} aria-hidden />
                    <span className="sr-only">(site externe)</span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-medium">Implantations</p>
              <ul className="mt-4 space-y-2.5 text-on-print-muted">
                {offices.map((o) => (
                  <li key={o.city}>{o.city}</li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-[clamp(4rem,8vw,6rem)] flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-7">
            <LamarckLogo className="h-7 w-auto" />
            <BCorpLogo className="h-12 w-auto" />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 t-small text-on-print-muted">
            <Link href="/mentions-legales" className="hover:text-on-print">
              Mentions légales
            </Link>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-on-print"
            >
              <LinkedinLogo size={18} aria-hidden />
              LinkedIn
            </a>
            <span>© 2026 Lamarck Group</span>
          </div>
        </div>
        <p className="t-legende mt-8 max-w-[80ch] text-on-print-muted/80">
          Planches : Bruguière, Lamarck et Bory de Saint-Vincent, Tableau encyclopédique et méthodique des trois règnes
          de la nature, Paris, 1791.
        </p>
      </div>
    </footer>
  );
}
