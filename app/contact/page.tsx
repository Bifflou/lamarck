import type { Metadata } from "next";
import { LinkedinLogo } from "@phosphor-icons/react/ssr";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { contact, offices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacter Lamarck Group, 43-45 avenue Kléber, 75116 Paris.",
};

const access = [
  { station: "Boissière", time: "2 min à pied" },
  { station: "Charles de Gaulle Étoile", time: "5 min à pied" },
  { station: "Trocadéro", time: "7 min à pied" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        intro="Un projet, une formation, une candidature : votre message sera transmis à la bonne équipe."
        specimen="spec-oursin"
        placement="right-[-4%] top-[56%] w-[44%] -translate-y-1/2"
      />

      <section className="wrap section-y grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div>
            <h2 className="t-h3">Siège</h2>
            <address className="mt-3 not-italic text-muted">
              {contact.address[0]}
              <br />
              {contact.address[1]}
              <br />
              <a href={`mailto:${contact.email}`} className="link-u text-ink">
                {contact.email}
              </a>
            </address>
            <ul className="mt-6 t-small text-muted">
              {access.map((a) => (
                <li key={a.station} className="flex justify-between gap-4 border-t border-line py-3">
                  <span className="text-ink">{a.station}</span>
                  <span>{a.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10">
            <h2 className="t-h3">Implantations</h2>
            <p className="mt-3 text-muted">{offices.map((o) => o.city).join(", ")}.</p>
          </div>
          <a
            href="https://www.linkedin.com/company/lamarck-group"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost mt-10"
          >
            <LinkedinLogo size={18} aria-hidden />
            Suivre Lamarck sur LinkedIn
          </a>
        </aside>
      </section>
    </>
  );
}
