import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { PageHero } from "@/components/PageHero";
import { PlanchePositive } from "@/components/Planche";
import { communities, contact, convictions, hiringSteps, people } from "@/lib/content";

const spontaneous = `mailto:${contact.email}?subject=${encodeURIComponent("Candidature spontanée")}`;

export const metadata: Metadata = {
  title: "Carrières",
  description:
    "Rejoindre Lamarck Group : huit communautés métier, un institut de formation intégré et une entreprise certifiée B Corp.",
};

export default function CarrieresPage() {
  return (
    <>
      <PageHero
        title="Carrières"
        intro="Nous recrutons des consultants en finance de marché, risques, data et IA, et gestion de projet, à Paris, Lille, Nantes et Bordeaux."
        specimen="bivalves"
        placement="right-[-6%] top-[-14%] w-[56%]"
      >
        <div className="flex flex-wrap gap-3">
          <a href={contact.jobsWttj} target="_blank" rel="noreferrer" className="btn btn-light gap-2">
            Voir les offres
            <ArrowUpRight size={16} aria-hidden />
            <span className="sr-only">(Welcome to the Jungle, site externe)</span>
          </a>
          <a href={spontaneous} className="btn btn-line">
            Candidature spontanée
          </a>
        </div>
      </PageHero>

      {/* La voix du groupe, en affiche */}
      <section className="wrap section-y">
        <ul className="space-y-10 lg:space-y-14">
          {convictions.map((c) => (
            <li key={c.title} className="grid items-baseline gap-x-8 gap-y-3 lg:grid-cols-12">
              <p className="t-poster lg:col-span-8">{c.title}</p>
              <p className="max-w-[34ch] t-lead text-muted lg:col-span-4">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface">
        <div className="wrap section-y grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <PlanchePositive nom="spec-asterie" className="w-56 lg:w-[80%]" />
          </div>
          <dl className="space-y-9 lg:col-span-6 lg:col-start-7 lg:self-center">
            <div>
              <dt className="t-h3">Un institut de formation dans le groupe</dt>
              <dd className="mt-2 max-w-[54ch] text-muted">
                Lamarck Institute, certifié Qualiopi, forme les consultants aux métiers de la finance, à la gestion de
                projet et aux soft skills. Un parcours certifiant, Lamarck AI Ready, prépare chacun à travailler avec
                l&apos;IA.
              </dd>
            </div>
            <div>
              <dt className="t-h3">Huit communautés métier</dt>
              <dd className="mt-2 max-w-[54ch] text-muted">
                Chaque consultant rejoint une communauté qui assure sa veille et sa progression :{" "}
                {communities.join(", ").toLowerCase().replace("alm", "ALM")}.
              </dd>
            </div>
            <div>
              <dt className="t-h3">Un employeur engagé</dt>
              <dd className="mt-2 max-w-[54ch] text-muted">
                Certifié B Corp depuis 2020, avec un index Egapro de 98/100 en 2026.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wrap section-y">
        <h2 className="t-h2">Portraits de collaborateurs</h2>
        <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6">
          {people.map((p, i) => (
            <li key={p.name} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <p className={i < 2 ? "t-h2" : "t-h3"}>{p.name}</p>
              <p className="mt-1 t-small text-muted">{p.role}</p>
              <p className="mt-4 max-w-[52ch] text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="print on-print">
        <div className="wrap section-y grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="t-h2">Recrutement</h2>
            <p className="mt-6 max-w-[36ch] t-lead text-on-print-muted">
              Les offres sont publiées sur Welcome to the Jungle et sur LinkedIn.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={contact.jobsWttj} target="_blank" rel="noreferrer" className="btn btn-light gap-2">
                Welcome to the Jungle
                <ArrowUpRight size={16} aria-hidden />
                <span className="sr-only">(site externe)</span>
              </a>
              <a href={contact.jobsLinkedin} target="_blank" rel="noreferrer" className="btn btn-line gap-2">
                LinkedIn
                <ArrowUpRight size={16} aria-hidden />
                <span className="sr-only">(site externe)</span>
              </a>
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {hiringSteps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3.5rem_1fr] py-5 first:pt-0">
                <span className="text-[2rem] font-medium leading-none tracking-[-0.03em]">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-medium leading-snug">{s.title}</h3>
                  <p className="mt-1 max-w-[44ch] text-on-print-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
