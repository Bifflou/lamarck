import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PageSkeleton } from "@/components/Skeleton";
import { caseStudies, contactLabel, poles, publications, trust } from "@/lib/content";

const themes: Record<string, string[]> = {
  "banque-finance": ["Risques", "Réglementaire"],
  "data-ia": ["Data et IA"],
  blockchain: ["Blockchain"],
  institute: ["Data et IA", "Ressources humaines"],
};

const placements: Record<string, string> = {
  "banque-finance": "right-[-4%] top-[56%] w-[47%] -translate-y-1/2",
  "data-ia": "right-[-10%] top-[52%] w-[54%] -translate-y-1/2",
  blockchain: "right-[9%] top-[52%] w-[29%] -translate-y-1/2 rotate-[14deg]",
  institute: "right-[-5%] top-[54%] w-[46%] -translate-y-1/2",
};

export function generateStaticParams() {
  return poles.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/expertises/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pole = poles.find((p) => p.slug === slug);
  return pole ? { title: pole.name, description: pole.short } : {};
}

export default function PolePage({ params }: PageProps<"/expertises/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PoleContent params={params} />
    </Suspense>
  );
}

async function PoleContent({ params }: { params: PageProps<"/expertises/[slug]">["params"] }) {
  const { slug } = await params;
  const pole = poles.find((p) => p.slug === slug);
  if (!pole) notFound();

  const cases = caseStudies.filter((c) => c.pole === pole.slug);
  const lectures = publications.filter((p) => themes[pole.slug]?.includes(p.theme)).slice(0, 3);
  const others = poles.filter((p) => p.slug !== pole.slug);

  return (
    <>
      <PageHero
        title={pole.name}
        intro={pole.short}
        back={{ href: "/expertises", label: "Expertises" }}
        specimen={pole.specimen}
        placement={placements[pole.slug]}
      />

      <section className="wrap section-y grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="max-w-[34ch] text-[clamp(1.35rem,1.15rem+0.8vw,1.95rem)] leading-[1.32] tracking-[-0.018em]">
            {pole.intro}
          </p>
          <div className="mt-12">
            <p className="font-medium">{pole.lead.name}</p>
            <p className="text-muted">{pole.lead.role}</p>
            {pole.team && <p className="mt-3 text-muted">{pole.team}</p>}
            {pole.partners && <p className="mt-3 text-muted">Partenaire : {pole.partners.join(", ")}.</p>}
            <Link href="/contact" className="btn btn-primary mt-8">
              {contactLabel}
            </Link>
          </div>
        </div>
        <dl className="lg:col-span-6 lg:col-start-7">
          {pole.expertises.map((e) => (
            <div key={e.name} className="border-t border-line py-6 last:border-b">
              <dt className="t-h3">{e.name}</dt>
              <dd className="mt-2 max-w-[56ch] text-muted">{e.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {pole.slug === "data-ia" && (
        <section className="bg-surface">
          <div className="wrap section-y grid items-end gap-8 lg:grid-cols-12">
            <p className="t-poster text-accent lg:col-span-7">
              <time dateTime="2027-12-02">{trust.deadline}</time>
            </p>
            <div className="lg:col-span-5">
              <p className="t-lead">{trust.deadlineText}</p>
              <p className="mt-4 text-muted">
                L&apos;offre {trust.name} réunit les quatre premières expertises de ce pôle pour s&apos;y préparer.
              </p>
            </div>
          </div>
        </section>
      )}

      {cases.length > 0 && (
        <section className="wrap section-y !pb-0">
          <h2 className="t-h2">Missions de référence</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {cases.map((c) => (
              <li key={c.slug}>
                <Link href={`/references/${c.slug}`} className="group block">
                  <p className="t-small text-muted">{c.client}</p>
                  <p className="t-h3 mt-2 max-w-[30ch] group-hover:text-accent">{c.title}</p>
                  <p className="mt-3 max-w-[48ch] text-muted">{c.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="wrap section-y grid gap-14 lg:grid-cols-12 lg:gap-8">
        {lectures.length > 0 && (
          <div className="lg:col-span-7">
            <h2 className="t-h3">À lire</h2>
            <ul className="mt-6 space-y-5">
              {lectures.map((a) => (
                <li key={a.slug}>
                  <Link href={`/publications/${a.slug}`} className="group block">
                    <span className="block text-lg font-medium leading-snug group-hover:text-accent">{a.title}</span>
                    <span className="t-small text-muted">
                      {a.author}, {a.date.toLowerCase()}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="t-h3">Les autres pôles</h2>
          <ul className="mt-6 space-y-2.5">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/expertises/${p.slug}`} className="link-u">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
