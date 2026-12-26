import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { PageHero } from "@/components/PageHero";
import { PublicationsList } from "@/components/PublicationsList";
import { contact, publications } from "@/lib/content";

export const metadata: Metadata = {
  title: "Publications",
  description: "Risques, réglementaire, data et IA, blockchain : les publications des équipes de Lamarck Group.",
};

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        title="Publications"
        intro="Risques, réglementaire, data et IA, blockchain : ce que nos équipes retiennent de leurs missions et de leur veille."
        specimen="spec-cloche"
        placement="right-[-3%] top-[54%] w-[46%] -translate-y-1/2"
      />
      <section className="wrap section-y">
        <PublicationsList items={publications} />
        <p className="mt-10 max-w-[60ch] text-muted">
          Ces pages résument des publications parues sur LinkedIn.{" "}
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-u inline-flex items-center gap-1 text-ink"
          >
            Suivre Lamarck Group
            <ArrowUpRight size={15} aria-hidden />
            <span className="sr-only">(site externe)</span>
          </a>
        </p>
      </section>
    </>
  );
}
