import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { contact, legal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site de Lamarck Group : éditeur, hébergeur, données personnelles et propriété intellectuelle.",
};

const sections = [
  { id: "editeur", title: "Éditeur du site" },
  { id: "hebergement", title: "Hébergement" },
  { id: "donnees", title: "Données personnelles" },
  { id: "cookies", title: "Cookies" },
  { id: "propriete", title: "Propriété intellectuelle" },
  { id: "responsabilite", title: "Responsabilité et liens" },
];

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-3 sm:gap-6">
      <dt className="t-small text-muted">{label}</dt>
      <dd className="sm:col-span-2">{children}</dd>
    </div>
  );
}

export default function MentionsLegalesPage() {
  const mail = (
    <a href={`mailto:${contact.email}`} className="link-u">
      {contact.email}
    </a>
  );

  return (
    <>
      <PageHero
        title="Mentions légales"
        intro="Dernière mise à jour : décembre 2026"
        specimen="spec-coquille"
        placement="right-[-2%] top-[56%] w-[42%] -translate-y-1/2"
      />

      <div className="wrap section-y grid gap-12 lg:grid-cols-12 lg:gap-8">
        <nav aria-label="Sommaire" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-[calc(var(--header-h)+2rem)] space-y-3 t-small">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-muted hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-[70ch] space-y-16 lg:col-span-8 lg:col-start-5">
          <section id="editeur">
            <h2 className="t-h3">Éditeur du site</h2>
            <dl className="mt-6 border-b border-line">
              <Row label="Raison sociale">{legal.name}</Row>
              <Row label="Forme">
                {legal.form} au capital de {legal.capital}
              </Row>
              <Row label="Siège social">{contact.address.join(", ")}</Row>
              <Row label="Immatriculation">
                SIREN {legal.siren}, {legal.rcs}
              </Row>
              <Row label="TVA intracommunautaire">{legal.vat}</Row>
              <Row label="Téléphone">{contact.phone}</Row>
              <Row label="E-mail">{mail}</Row>
              <Row label="Directeur de la publication">{legal.director}</Row>
            </dl>
          </section>

          <section id="hebergement">
            <h2 className="t-h3">Hébergement</h2>
            <dl className="mt-6 border-b border-line">
              <Row label="Hébergeur">{legal.host.name}</Row>
              <Row label="Société">{legal.host.detail}</Row>
              <Row label="Adresse">{legal.host.address}</Row>
            </dl>
          </section>

          <section id="donnees" className="space-y-4 text-muted">
            <h2 className="t-h3 text-ink">Données personnelles</h2>
            <p>
              Conformément au règlement (UE) 2016/679 (RGPD), vous disposez d&apos;un droit d&apos;accès, de
              rectification, d&apos;opposition et de suppression des données vous concernant. Pour l&apos;exercer, écrivez
              à {mail}.
            </p>
            <p>
              <span className="font-medium text-ink">Prospects, partenaires et clients.</span> Les informations transmises
              par le formulaire de contact servent uniquement à répondre à votre demande. Elles ne font l&apos;objet
              d&apos;aucune autre utilisation.
            </p>
            <p>
              <span className="font-medium text-ink">Candidats.</span> Les candidatures reçues sont intégrées à notre base
              de données afin d&apos;être étudiées au regard des postes à pourvoir au sein du groupe. Vous pouvez demander
              à tout moment l&apos;accès, la rectification ou la suppression des données de votre candidature.
            </p>
          </section>

          <section id="cookies" className="space-y-4 text-muted">
            <h2 className="t-h3 text-ink">Cookies</h2>
            <p>
              Ce site n&apos;utilise aucun cookie de mesure d&apos;audience ou de publicité, ni aucun traceur susceptible
              d&apos;interférer avec la vie privée des visiteurs.
            </p>
          </section>

          <section id="propriete" className="space-y-4 text-muted">
            <h2 className="t-h3 text-ink">Propriété intellectuelle</h2>
            <p>
              Le site et les éléments qui le composent (textes, arborescence, logiciels, animations, photographies,
              illustrations, schémas, représentations graphiques, logos) sont des œuvres protégées par les articles
              L.111-1 et suivants du Code de la propriété intellectuelle. Sauf mention contraire, ils sont la propriété
              exclusive de Lamarck Group.
            </p>
            <p>
              Toute reproduction, représentation ou diffusion, totale ou partielle, à d&apos;autres fins qu&apos;un usage
              personnel et non commercial est interdite sans autorisation préalable.
            </p>
            <p>
              Illustrations : planches du Tableau encyclopédique et méthodique des trois règnes de la nature
              (Bruguière, Lamarck et Bory de Saint-Vincent, Paris, 1791), domaine public, numérisations diffusées par
              Wikimedia Commons.
            </p>
          </section>

          <section id="responsabilite" className="space-y-4 text-muted">
            <h2 className="t-h3 text-ink">Responsabilité et liens</h2>
            <p>
              Lamarck Group s&apos;efforce d&apos;assurer l&apos;exactitude et la mise à jour des informations publiées
              sur ce site, et se réserve le droit d&apos;en corriger le contenu à tout moment. Ces informations ne
              constituent ni une garantie ni un engagement.
            </p>
            <p>
              Le site peut renvoyer vers des sites tiers dont Lamarck Group n&apos;est pas l&apos;éditeur et dont il ne
              peut contrôler ni le contenu ni la collecte éventuelle de données.
            </p>
            <p>Toute demande de mise en place d&apos;un lien vers ce site peut être adressée à {mail}.</p>
          </section>
        </div>
      </div>
    </>
  );
}
