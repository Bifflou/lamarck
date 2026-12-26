import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PageSkeleton } from "@/components/Skeleton";
import { caseStudies, contactLabel, poles } from "@/lib/content";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/references/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default function CaseStudyPage({ params }: PageProps<"/references/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({ params }: { params: PageProps<"/references/[slug]">["params"] }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  const pole = poles.find((p) => p.slug === c.pole);
  const other = caseStudies.find((x) => x.slug !== c.slug);

  return (
    <article>
      <PageHero
        title={c.title}
        titleSize="article"
        back={{ href: "/references", label: "Références" }}
        specimen={c.specimen}
        placement="right-[-7%] top-1/2 w-[42%] -translate-y-1/2"
      />
      <div className="wrap section-y grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <dl className="space-y-5">
            <div>
              <dt className="t-small text-muted">Client</dt>
              <dd className="mt-0.5">{c.client}</dd>
            </div>
            <div>
              <dt className="t-small text-muted">Sujet</dt>
              <dd className="mt-0.5">{c.theme}</dd>
            </div>
            {pole && (
              <div>
                <dt className="t-small text-muted">Pôle</dt>
                <dd className="mt-0.5">
                  <Link href={`/expertises/${pole.slug}`} className="link-u">
                    {pole.name}
                  </Link>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <p className="max-w-[40ch] text-[clamp(1.35rem,1.15rem+0.8vw,1.95rem)] leading-[1.32] tracking-[-0.018em]">
            {c.context}
          </p>
          <h2 className="t-h3 mt-16">Intervention</h2>
          <ol className="mt-4">
            {c.approach.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] py-5">
                <span className="text-[1.7rem] font-medium leading-none tracking-[-0.03em] text-accent">{i + 1}</span>
                <div>
                  <p className="text-lg font-medium leading-snug">{step.title}</p>
                  <p className="mt-1.5 max-w-[54ch] text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <section className="bg-surface">
        <div className="wrap section-y grid gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 className="t-h2 lg:col-span-4">Résultats</h2>
          <ul className="space-y-5 lg:col-span-7 lg:col-start-6">
            {c.results.map((r) => (
              <li key={r} className="t-h3 max-w-[40ch]">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="wrap flex flex-wrap items-center justify-between gap-8 py-[calc(var(--section)*0.7)]">
        {other && (
          <p className="max-w-[52ch] t-lead text-muted">
            Autre référence :{" "}
            <Link href={`/references/${other.slug}`} className="link-u text-ink">
              {other.title}
            </Link>
          </p>
        )}
        <Link href="/contact" className="btn btn-primary">
          {contactLabel}
        </Link>
        <p className="w-full t-small text-muted">
          Maquette : déroulé reconstitué à partir du site actuel, à valider.
        </p>
      </div>
    </article>
  );
}
