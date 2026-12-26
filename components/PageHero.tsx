import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { Legende, Planche } from "./Planche";
import type { NomPlanche } from "@/lib/planches";

type Props = {
  title: string;
  /** "article" : titres longs, donc plus petits et sur une colonne plus large. */
  titleSize?: "page" | "article";
  intro?: string;
  back?: { href: string; label: string };
  specimen: NomPlanche;
  /** Placement du spécimen dans le tirage (il déborde volontairement). */
  placement?: string;
  /** Planche entière, sur téléphone : hauteur de la gravure à montrer (0 % en haut, 100 % en bas). */
  cadrage?: string;
  children?: React.ReactNode;
};

/** Ouverture des pages internes : un tirage bleu de Prusse, un spécimen par page. */
export function PageHero({
  title,
  titleSize = "page",
  intro,
  back,
  specimen,
  placement = "right-[-6%] top-1/2 w-[46%] -translate-y-1/2",
  cadrage = "50%",
  children,
}: Props) {
  // Les planches entières ont des bords droits : elles se fondent dans le tirage. Les spécimens sont détourés.
  const entiere = !specimen.startsWith("spec-");
  return (
    <section className="print on-print sous-entete">
      <div className="cadre">
        <div className="revele revele-page md:absolute md:inset-0">
          <Planche
            nom={specimen}
            priority
            sizes={entiere ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 50vw, 80vw"}
            style={{ "--y": cadrage } as React.CSSProperties}
            className={`absolute ${placement} ${
              entiere ? "max-md:planche-bandeau md:planche-fondue" : "max-md:specimen-tete"
            }`}
          />
        </div>
      </div>
      <div className="apparait wrap flex flex-col justify-end pb-10 max-md:pt-8 md:min-h-[min(74svh,42rem)] md:pt-[calc(var(--header-h)+2rem)] lg:pb-12">
        {back && (
          <Link
            href={back.href}
            className="mb-5 inline-flex py-1 items-center gap-2 self-start t-small text-on-print-muted transition-colors hover:text-on-print md:mb-auto"
          >
            <ArrowLeft size={16} aria-hidden />
            {back.label}
          </Link>
        )}
        <h1
          className={`md:mt-10 ${
            titleSize === "article"
              ? "max-w-[20ch] text-[clamp(2.1rem,1.4rem+2.4vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.034em] text-balance"
              : "t-h1 max-w-[13ch]"
          }`}
        >
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-[46ch] t-lead md:max-xl:max-w-[40vw] text-on-print-muted">{intro}</p>}
        {children && <div className="mt-9 md:max-xl:max-w-[40vw]">{children}</div>}
        <Legende nom={specimen} className="mt-9 text-on-print-muted/80 md:mt-10" />
      </div>
    </section>
  );
}
