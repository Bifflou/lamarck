import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/Accordion";
import { BCorpLogo } from "@/components/BCorpLogo";
import { PageHero } from "@/components/PageHero";
import { Planche, PlanchePositive } from "@/components/Planche";
import { alsoIn, communities, keystone, leaders, offices, poles, timeline } from "@/lib/content";

export const metadata: Metadata = {
  title: "Le Groupe",
  description:
    "Lamarck Group, groupe de conseil français et indépendant de plus de 200 collaborateurs, certifié B Corp depuis 2020.",
};

export default function GroupePage() {
  return (
    <>
      <PageHero
        title="Le Groupe"
        intro="Un groupe de conseil français et indépendant, dirigé par ses fondateurs."
        specimen="arborescence"
        placement="right-[-7%] top-[-4%] w-[58%]"
        cadrage="100%"
      />

      {/* Le nom : l'histoire vraie derrière les planches du site */}
      <section className="wrap section-y grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <PlanchePositive nom="spec-peigne" className="w-[70%] max-lg:mx-auto lg:col-span-5 lg:w-[88%]" />
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="t-h2">Lamarck, le naturaliste</h2>
          <div className="mt-7 space-y-5 font-serif text-[1.25rem] leading-[1.62]">
            <p>
              Jean-Baptiste de Lamarck, professeur au Muséum d&apos;histoire naturelle, a donné leur nom aux
              invertébrés. En 1809, il propose la première théorie d&apos;ensemble de la transformation des espèces :
              le vivant change parce que son milieu change.
            </p>
            <p>
              Les planches de ce site viennent du Tableau encyclopédique et méthodique de 1791, auquel il a contribué.
              Leur bleu est celui du cyanotype, le procédé avec lequel Anna Atkins réalisa le premier livre illustré de
              photographies. Vingt ans plus tôt, elle avait dessiné les coquillages de l&apos;édition anglaise
              d&apos;un traité de Lamarck.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap section-y grid gap-12 lg:grid-cols-12 lg:gap-8">
          <h2 className="t-h2 lg:col-span-4">Histoire</h2>
          <ol className="lg:col-span-8">
            {timeline.map((step) => (
              <li key={step.year} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-6 py-4 sm:grid-cols-[8rem_1fr]">
                <span className="text-[clamp(1.4rem,1.2rem+0.8vw,2rem)] font-medium leading-none tracking-[-0.03em] text-accent">
                  {step.year}
                </span>
                <span className="t-lead">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section-y grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <h2 className="t-h2">Direction</h2>
          <h3 className="mt-12 font-medium">Responsables de pôle</h3>
          <ul className="mt-4 space-y-3">
            {poles.slice(0, 3).map((p) => (
              <li key={p.slug}>
                {p.lead.name}
                <Link href={`/expertises/${p.slug}`} className="block t-small text-muted hover:text-accent">
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              {keystone.lead}
              <span className="block t-small text-muted">Assurance et gestion d&apos;actifs</span>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion defaultOpen={0} items={leaders.map((l) => ({ title: l.name, meta: l.role, content: l.bio }))} />
        </div>
      </section>

      <section id="lab" className="print on-print">
        <Planche
          nom="meduses"
          sizes="(min-width: 1024px) 50vw, 100vw"
          style={{ "--y": "4%" } as React.CSSProperties}
          className="-z-10 max-lg:planche-bandeau lg:planche-fondue lg:absolute lg:right-[-3%] lg:top-[-8%] lg:w-[50%]"
        />
        <div className="wrap section-y max-lg:pt-8 lg:min-h-[44rem]">
          <h2 className="t-h1">Le Lab R&amp;D</h2>
          <p className="mt-7 max-w-[34ch] t-lead">
            Le Lab étudie la matérialité des risques climatiques au sein des risques des banques.
          </p>
          <div className="mt-6 max-w-[48ch] space-y-4 text-on-print-muted">
            <p>
              Mathématiciens et chercheurs en environnement y évaluent les risques physiques liés aux événements
              extrêmes, et les traduisent en indicateurs utilisables par les équipes crédit et risques.
            </p>
            <p>
              Le Lab est lié à l&apos;Institut Louis Bachelier par des conventions de recherche. Ses travaux
              alimentent directement les missions du groupe.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section-y grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <BCorpLogo className="h-24 w-auto text-ink" />
          <h2 className="t-h2 mt-9">Engagements</h2>
          <p className="mt-6 max-w-[54ch] text-muted">
            La responsabilité sociétale fait partie de la stratégie du groupe depuis sa création : qualité de vie au
            travail, évolution des collaborateurs, formation continue. Certifié B Corp depuis 2020, Lamarck a renouvelé
            sa certification avec un score de 100,3 et obtient 98/100 à l&apos;index Egapro 2026. Le groupe est membre
            de la Communauté du Coq Vert de Bpifrance.
          </p>
          <h3 className="mt-12 font-medium">Huit communautés métier</h3>
          <p className="mt-3 max-w-[54ch] text-muted">
            Elles assurent la veille, construisent les offres et forment en interne : {communities.join(", ").toLowerCase().replace("alm", "ALM")}.
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
          <h2 className="t-h3">Implantations</h2>
          <ul className="mt-6">
            {offices.map((o) => (
              <li key={o.city} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-line py-4">
                <span className="text-lg font-medium">{o.city}</span>
                <span className="t-small text-muted">{o.detail}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-line pt-4 t-small text-muted">Le groupe intervient aussi à {alsoIn.join(", ")}.</p>
        </div>
      </section>
    </>
  );
}
