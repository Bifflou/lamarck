import type { Metadata } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { contact, legal, offices, siteUrl } from "@/lib/content";
import { estMaquette, maquetteUrl } from "@/lib/maquette";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

// Données structurées pour les moteurs de recherche (fiche entreprise).
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: legal.name,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  email: contact.email,
  foundingDate: "2014",
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.address[0],
    postalCode: "75116",
    addressLocality: "Paris",
    addressCountry: "FR",
  },
  areaServed: offices.map((o) => o.city),
  sameAs: [contact.linkedin],
};

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(estMaquette ? `${maquetteUrl}/` : siteUrl),
  // La maquette publiée ne doit pas concurrencer le site officiel dans les moteurs de recherche.
  robots: estMaquette ? { index: false, follow: false } : undefined,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: estMaquette ? "Maquette de refonte, Lamarck Group" : "Lamarck Group",
    ...(estMaquette ? { images: [{ url: `${maquetteUrl}/partage.png`, width: 1200, height: 630 }] } : {}),
  },
  title: {
    default: "Lamarck Group | Conseil en transformation, banques et entreprises",
    template: "%s | Lamarck Group",
  },
  description:
    "Groupe de conseil indépendant certifié B Corp. Plus de 200 collaborateurs en finance, data et IA, et blockchain, au service des banques et des entreprises.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning : le script ci-dessous pose data-theme sur <html> avant l'hydratation.
    <html lang="fr" className={`${schibsted.variable} ${newsreader.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="relative flex min-h-dvh flex-col">
        {!estMaquette && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
          />
        )}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Aller au contenu
        </a>
        {estMaquette && (
          <p className="bg-ink px-4 py-2 text-center text-[0.8125rem] leading-snug text-paper">
            Maquette de refonte. Ceci n&apos;est pas le site officiel de{" "}
            <a href={siteUrl} className="underline underline-offset-2">
              Lamarck Group
            </a>
            .
          </p>
        )}
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
