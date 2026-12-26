import type { Metadata } from "next";
import { Fragment, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { PageHero } from "@/components/PageHero";
import { PageSkeleton } from "@/components/Skeleton";
import { contact, publications } from "@/lib/content";

export function generateStaticParams() {
  return publications.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/publications/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = publications.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default function PublicationPage({ params }: PageProps<"/publications/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PublicationContent params={params} />
    </Suspense>
  );
}

async function PublicationContent({ params }: { params: PageProps<"/publications/[slug]">["params"] }) {
  const { slug } = await params;
  const p = publications.find((x) => x.slug === slug);
  if (!p) notFound();
  const more = publications.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <article>
      <PageHero
        title={p.title}
        titleSize="article"
        back={{ href: "/publications", label: "Publications" }}
        specimen={p.specimen}
        placement={
          p.specimen === "spec-oscabrion"
            ? "right-[6%] top-1/2 w-[24%] -translate-y-1/2 rotate-[14deg]"
            : "right-[-8%] top-1/2 w-[40%] -translate-y-1/2"
        }
      />
      <div className="wrap section-y grid gap-12 lg:grid-cols-12 lg:gap-8">
        <aside className="lg:col-span-3">
          <p className="font-medium">{p.author}</p>
          <p className="text-muted">{p.authorRole}</p>
          <p className="mt-4 text-muted">
            {p.theme}
            <br />
            {p.date}
          </p>
        </aside>
        <div className="lg:col-span-7 lg:col-start-5">
          <p className="t-lead mb-10 max-w-[52ch] font-medium">{p.excerpt}</p>
          <div className="prose-lamarck max-w-[64ch]">
            {p.body.map((b, i) => (
              <Fragment key={i}>
                {b.heading && <h2>{b.heading}</h2>}
                <p>{b.text}</p>
              </Fragment>
            ))}
          </div>
          <p className="mt-12 text-muted">
            Résumé d&apos;une publication parue sur LinkedIn.{" "}
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-u inline-flex items-center gap-1 text-ink"
            >
              Voir la page de Lamarck Group
              <ArrowUpRight size={15} aria-hidden />
              <span className="sr-only">(site externe)</span>
            </a>
          </p>
        </div>
      </div>
      <aside className="bg-surface">
        <div className="wrap py-[calc(var(--section)*0.75)]">
          <h2 className="t-h3">À lire aussi</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {more.map((x) => (
              <li key={x.slug}>
                <Link href={`/publications/${x.slug}`} className="group block">
                  <span className="t-small text-muted">{x.theme}</span>
                  <span className="mt-1.5 block text-lg font-medium leading-snug group-hover:text-accent">{x.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </article>
  );
}
