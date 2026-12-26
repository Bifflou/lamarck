import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlanchePositive } from "@/components/Planche";
import { caseStudies, poles, testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Références",
  description: "Missions de Lamarck Group auprès des banques, assureurs et sociétés de gestion, et témoignages clients.",
};

export default function ReferencesPage() {
  return (
    <>
      <PageHero
        title="Références"
        intro="Des missions menées auprès d'institutions financières, présentées de façon anonyme à la demande de nos clients."
        specimen="peignes"
        placement="right-[-5%] top-[-12%] w-[52%]"
        cadrage="18%"
      />

      <section className="wrap section-y">
        <ul className="space-y-[calc(var(--section)*0.8)]">
          {caseStudies.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/references/${c.slug}`}
                className="group grid items-center gap-8 sm:grid-cols-[minmax(9rem,18rem)_1fr] sm:gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20"
              >
                <PlanchePositive nom={c.specimen} className="specimen w-40 sm:w-full" />
                <div>
                  <p className="text-muted">
                    {c.client}, pôle {poles.find((p) => p.slug === c.pole)?.name}
                  </p>
                  <h2 className="t-h2 mt-3 max-w-[20ch] group-hover:text-accent">{c.title}</h2>
                  <p className="mt-5 max-w-[52ch] text-muted">{c.summary}</p>
                  <span className="link-u mt-7 inline-block font-medium">Lire le cas</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface">
        <div className="wrap section-y">
          <h2 className="t-h2">Témoignages clients</h2>
          <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-2 lg:gap-20">
            {testimonials.map((t) => (
              <figure key={t.author}>
                <blockquote className="font-serif text-[clamp(1.35rem,1.15rem+0.8vw,1.95rem)] leading-[1.38] tracking-[-0.008em]">
                  {"«\u00a0"}
                  {t.quote}
                  {"\u00a0»"}
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-medium">{t.author}</span>
                  <span className="t-small text-muted">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-16 t-small text-muted">
            Maquette : déroulé des missions reconstitué à partir du site actuel, à valider par les équipes.
          </p>
        </div>
      </section>
    </>
  );
}
