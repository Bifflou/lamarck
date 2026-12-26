import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { PageHero } from "@/components/PageHero";
import { Planche, PlanchePositive } from "@/components/Planche";
import { keystone, poles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Expertises",
  description: "Banque et finance, data et IA, blockchain et tokenisation, formation : les pôles de Lamarck Group.",
};

export default function ExpertisesPage() {
  return (
    <>
      <PageHero
        title="Expertises"
        intro="Trois pôles de conseil et un institut de formation, au service des banques, des assureurs, des gestionnaires d'actifs et des entreprises."
        specimen="spec-asterie"
        placement="right-[-9%] top-[54%] w-[52%] -translate-y-1/2"
      />

      {/* Une double page par pôle : la planche entière à gauche, la table des matières à droite */}
      <div className="wrap section-y space-y-[calc(var(--section)*0.9)]">
        {poles.map((p) => (
          <section key={p.slug} className="grid gap-9 md:grid-cols-12 md:gap-8">
            <Link
              href={`/expertises/${p.slug}`}
              tabIndex={-1}
              aria-hidden
              className="print on-print group block aspect-[4/5] self-start md:col-span-5"
            >
              <Planche
                nom={p.planche}
                sizes="(min-width: 768px) 42vw, 100vw"
                className="specimen derive absolute left-[-2%] top-[-2%] w-[104%]"
              />
            </Link>
            <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
              <h2 className="t-h2">
                <Link href={`/expertises/${p.slug}`} className="hover:text-accent">
                  {p.name}
                </Link>
              </h2>
              <p className="mt-5 max-w-[50ch] t-lead text-muted">{p.intro}</p>
              <ul className="mt-9 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {p.expertises.map((e) => (
                  <li key={e.name}>{e.name}</li>
                ))}
              </ul>
              <Link href={`/expertises/${p.slug}`} className="btn btn-primary mt-10">
                Voir le pôle
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-surface">
        <div className="wrap grid items-center gap-10 py-[calc(var(--section)*0.7)] sm:grid-cols-[auto_1fr] sm:gap-14">
          <PlanchePositive nom="spec-bivalve" className="w-40 lg:w-56" />
          <div>
            <h2 className="t-h2">{keystone.name}</h2>
            <p className="mt-4 max-w-[48ch] t-lead text-muted">
              {keystone.short} Le cabinet est dirigé par {keystone.lead}.
            </p>
            <a
              href={keystone.url}
              target="_blank"
              rel="noreferrer"
              className="link-u mt-6 inline-flex items-center gap-1.5 font-medium"
            >
              keystone-lamarck.com
              <ArrowUpRight size={16} aria-hidden />
              <span className="sr-only">(site externe)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
