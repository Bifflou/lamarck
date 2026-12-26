import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Legende, Planche, PlanchePositive } from "@/components/Planche";
import {
  caseStudies,
  contactLabel,
  distinctions,
  facts,
  keystone,
  offices,
  partners,
  poles,
  publications,
  testimonials,
  trust,
} from "@/lib/content";

export default function Home() {
  const [finance, data, blockchain, institute] = poles;
  const cas = caseStudies[0];
  const quote = testimonials[0];
  const villes = offices
    .map((o) => o.city)
    .join(", ")
    .replace(/, ([^,]*)$/, " et $1");

  return (
    <>
      {/* Ouverture : la planche pousse depuis sa base (seule séquence automatique du site) */}
      <section className="print on-print sous-entete flex min-h-[100svh] flex-col md:block md:min-h-0">
        <div className="wrap flex flex-col pb-8 pt-[calc(var(--header-h)+2.5rem)] md:min-h-[min(100svh,60rem)] md:justify-end md:pb-10 lg:pb-14">
          <div>
            <h1 className="t-poster max-w-[7.3em]">Conseil en transformation des banques et des entreprises</h1>
            <p className="mt-7 max-w-[34ch] t-lead text-on-print-muted md:max-lg:max-w-[22ch] lg:max-xl:max-w-[25ch]">
              Plus de 200 collaborateurs en finance, data et IA, et blockchain. Groupe indépendant, certifié
              B&nbsp;Corp depuis 2020.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 md:max-xl:max-w-[16rem]">
              <Link href="/expertises" className="btn btn-light">
                Découvrir nos expertises
              </Link>
              <Link href="/contact" className="btn btn-line">
                {contactLabel}
              </Link>
            </div>
          </div>
          <Legende nom="arborescence" className="mt-14 text-on-print-muted max-md:hidden" />
        </div>
        <div className="cadre cadre-bas cadre-gauche">
          <Planche
            nom="arborescence"
            priority
            sizes="(min-width: 768px) 62vw, 116vw"
            className="revele absolute max-md:left-[-8%] max-md:top-0 max-md:w-[116%] md:bottom-[-14%] md:right-[-6%] md:w-[104%]"
          />
        </div>
      </section>

      {/* Le groupe en une phrase, ses distinctions en regard */}
      <section className="wrap section-y grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="max-w-[30ch] text-[clamp(1.5rem,1.15rem+1.35vw,2.6rem)] leading-[1.24] tracking-[-0.022em]">
            Fondé en {facts.founded}, Lamarck réunit {facts.people} collaborateurs à {villes}. Le groupe accompagne{" "}
            {facts.clients} institutions financières et a réalisé {facts.revenue} de chiffre d&apos;affaires en{" "}
            {facts.revenueYear}.
          </p>
          <Link href="/groupe" className="link-u mt-9 inline-block font-medium">
            Découvrir le groupe
          </Link>
        </div>
        <dl className="self-end lg:col-span-4 lg:col-start-9">
          {distinctions.map((d) => (
            <div key={d.nom} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-line py-4">
              <dt className="font-medium">{d.nom}</dt>
              <dd className="text-xl font-medium tracking-[-0.02em] text-accent">{d.valeur}</dd>
              <dd className="col-span-2 t-small text-muted">{d.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Trois pôles : trois tirages, un spécimen chacun */}
      <section className="wrap pb-[var(--section)]">
        <h2 className="t-h2">Trois pôles d&apos;expertise</h2>
        <div className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-12 lg:grid-rows-[23rem_23rem] lg:gap-4">
          <Link
            href={`/expertises/${finance.slug}`}
            className="print on-print group flex min-h-[34rem] sm:max-lg:min-h-[28rem] flex-col justify-end p-6 sm:p-9 lg:col-span-6 lg:row-span-2"
          >
            <Planche
              nom={finance.specimen}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="specimen derive absolute left-1/2 top-[-9%] -z-10 w-[112%] -translate-x-[42%] sm:max-lg:left-auto sm:max-lg:right-[-5%] sm:max-lg:w-[64%] sm:max-lg:translate-x-0"
            />
            <span className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-print from-35% to-transparent" />
            <h3 className="t-h2">{finance.name}</h3>
            <p className="mt-3 max-w-[42ch] text-on-print-muted">{finance.short}</p>
          </Link>
          <Link
            href={`/expertises/${data.slug}`}
            className="print on-print group flex min-h-[26rem] flex-col justify-end p-6 sm:p-9 lg:col-span-6 lg:min-h-0"
          >
            <Planche
              nom={data.specimen}
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="specimen derive absolute right-[-12%] top-[-22%] -z-10 w-[88%] sm:w-[70%] lg:right-[-9%] lg:top-[-28%] lg:w-[74%]"
            />
            <span className="absolute inset-0 -z-10 bg-linear-to-tr from-print from-28% to-transparent to-62%" />
            <h3 className="t-h2">{data.name}</h3>
            <p className="mt-3 max-w-[30ch] text-on-print-muted">{data.short}</p>
          </Link>
          <Link
            href={`/expertises/${blockchain.slug}`}
            className="print on-print group flex min-h-[26rem] flex-col justify-end p-6 sm:p-9 lg:col-span-6 lg:min-h-0"
          >
            <Planche
              nom={blockchain.specimen}
              sizes="(min-width: 1024px) 24vw, 60vw"
              className="specimen derive absolute right-[4%] top-[-14%] -z-10 w-[52%] sm:w-[38%] lg:right-[7%] lg:top-[-16%] lg:w-[41%]"
            />
            <span className="absolute inset-0 -z-10 bg-linear-to-tr from-print from-30% to-transparent to-60%" />
            <h3 className="t-h2 max-w-[10ch]">{blockchain.name}</h3>
            <p className="mt-3 max-w-[30ch] text-on-print-muted">{blockchain.short}</p>
          </Link>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:gap-4">
          <Link href={`/expertises/${institute.slug}`} className="group flex items-center gap-6">
            <PlanchePositive nom="spec-oursin" className="specimen w-24 shrink-0 sm:w-28" />
            <span>
              <span className="t-h3 block group-hover:text-accent">{institute.name}</span>
              <span className="mt-1.5 block max-w-[34ch] text-muted">{institute.short}</span>
            </span>
          </Link>
          <a href={keystone.url} target="_blank" rel="noreferrer" className="group flex items-center gap-6">
            <PlanchePositive nom="spec-bivalve" className="specimen w-24 shrink-0 sm:w-28" />
            <span>
              <span className="t-h3 block group-hover:text-accent">
                {keystone.name}
                <ArrowUpRight size={18} aria-hidden className="ml-1.5 inline align-baseline text-muted" />
                <span className="sr-only">(site externe)</span>
              </span>
              <span className="mt-1.5 block max-w-[34ch] text-muted">{keystone.short}</span>
            </span>
          </a>
        </div>
      </section>

      {/* TRUST : l'échéance réglementaire et ce que le groupe propose */}
      <section className="bg-surface">
        <div className="wrap section-y grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="text-[clamp(3.1rem,1.4rem+6.6vw,8.25rem)] font-medium leading-[0.92] tracking-[-0.05em] text-accent">
              <time dateTime="2027-12-02" className="block max-w-[6em]">
                {trust.deadline}
              </time>
            </p>
            <p className="mt-7 max-w-[38ch] t-lead">{trust.deadlineText}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="t-h3">{trust.name}, notre offre data et IA pour la banque</h2>
            <dl className="mt-8 space-y-7">
              {data.expertises.slice(0, 4).map((e) => (
                <div key={e.name}>
                  <dt className="font-medium">{e.name}</dt>
                  <dd className="mt-1 max-w-[46ch] text-muted">{e.text}</dd>
                </div>
              ))}
            </dl>
            <Link href={`/expertises/${data.slug}`} className="btn btn-primary mt-10">
              Voir le pôle Data et IA
            </Link>
          </div>
        </div>
      </section>

      {/* Une mission, un témoignage */}
      <section className="wrap section-y">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="t-h2">Références clients</h2>
          <Link href="/references" className="link-u font-medium">
            Toutes les références
          </Link>
        </div>
        <div className="mt-12 grid gap-16 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <Link href={`/references/${cas.slug}`} className="group lg:col-span-6">
            <p className="text-muted">{cas.client}</p>
            <h3 className="mt-4 max-w-[18ch] text-[clamp(1.6rem,1.25rem+1.3vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.027em] group-hover:text-accent">
              {cas.title}
            </h3>
            <p className="mt-5 max-w-[48ch] text-muted">{cas.summary}</p>
            <span className="link-u mt-7 inline-block font-medium">Lire le cas</span>
          </Link>
          <figure className="self-end lg:col-span-5 lg:col-start-8">
            <blockquote className="font-serif text-[clamp(1.35rem,1.15rem+0.75vw,1.9rem)] leading-[1.38] tracking-[-0.008em]">
              {"«\u00a0"}
              {quote.quote}
              {"\u00a0»"}
            </blockquote>
            <figcaption className="mt-6 t-small text-muted">
              {quote.author}, {quote.role}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Lab : pleine largeur, la méduse occupe l'espace */}
      <section className="print on-print">
        <Planche
          nom="spec-meduse"
          sizes="(min-width: 1024px) 68vw, 120vw"
          className="derive absolute -z-10 max-lg:left-[-14%] max-lg:top-8 max-lg:w-[122%] sm:max-lg:left-[-3%] sm:max-lg:w-[88%] lg:left-[-3%] lg:top-1/2 lg:w-[66%] lg:-translate-y-1/2"
        />
        <div className="wrap grid lg:min-h-[46rem] lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-end pb-16 pt-[100vw] sm:max-lg:pt-[72vw] lg:col-span-4 lg:col-start-9 lg:justify-center lg:py-24">
            <h2 className="t-h2">Le Lab R&amp;D</h2>
            <p className="mt-6 t-lead">
              Nos chercheurs mesurent la matérialité des risques climatiques au sein des risques bancaires.
            </p>
            <p className="mt-5 text-on-print-muted">
              Le Lab travaille avec l&apos;Institut Louis Bachelier, dans le cadre de conventions de recherche. Ses
              méthodes servent directement les missions du pôle Banque et finance.
            </p>
            <Link href="/groupe#lab" className="btn btn-line mt-9 self-start">
              Découvrir le Lab
            </Link>
          </div>
        </div>
      </section>

      {/* Publications : un index, comme une table des matières */}
      <section className="wrap section-y">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="t-h2">Publications</h2>
          <Link href="/publications" className="link-u font-medium">
            Toutes les publications
          </Link>
        </div>
        <ul className="mt-10 lg:mt-14">
          {publications.slice(0, 4).map((p) => (
            <li key={p.slug} className="border-t border-line last:border-b">
              <Link
                href={`/publications/${p.slug}`}
                className="group grid gap-x-8 gap-y-2 py-7 md:grid-cols-12 md:items-baseline lg:py-8"
              >
                <span className="t-small text-muted md:col-span-2">{p.theme}</span>
                <span className="t-h3 max-w-[34ch] group-hover:text-accent md:col-span-7">{p.title}</span>
                <span className="t-small text-muted md:col-span-3 md:text-right">
                  {p.author}, {p.date.toLowerCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-[calc(var(--section)*0.8)] font-medium">Partenaires</h2>
        <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-5">
          {partners.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="noreferrer" className="group inline-block">
                <span className="t-h3 inline-flex items-center gap-1.5 group-hover:text-accent">
                  {p.name}
                  <ArrowUpRight size={16} aria-hidden className="text-muted" />
                  <span className="sr-only">(site externe)</span>
                </span>
                <span className="block t-small text-muted">{p.role}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Carrières : la planche en positif, trait bleu sur papier */}
      <section className="overflow-hidden bg-surface">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="py-[var(--section)] max-lg:pb-0 lg:col-span-5">
            <h2 className="t-h2">Rejoindre Lamarck</h2>
            <p className="mt-6 max-w-[38ch] t-lead text-muted">
              Huit communautés métier et un institut de formation interne pour progresser d&apos;une mission à
              l&apos;autre.
            </p>
            <Link href="/carrieres" className="btn btn-primary mt-9">
              Voir les carrières
            </Link>
          </div>
          <div className="relative h-[min(96vw,30rem)] max-lg:-mx-[var(--gutter)] max-lg:overflow-hidden max-lg:mask-t-from-75% lg:col-span-6 lg:col-start-7 lg:h-[36rem]">
            <PlanchePositive nom="bivalves" className="absolute left-0 top-[-12%] w-[108%] lg:w-[118%]" />
          </div>
        </div>
      </section>
    </>
  );
}
