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
  children,
}: Props) {
  return (
    <section className="print on-print sous-entete">
      <div className="cadre">
        <Planche
          nom={specimen}
          priority
          sizes="(min-width: 768px) 50vw, 90vw"
          className={`absolute max-md:left-auto max-md:right-[-30%] max-md:top-[-6%] max-md:w-[95%] max-md:translate-y-0 max-md:opacity-50 ${placement}`}
        />
      </div>
      <div className="wrap flex min-h-[min(74vh,42rem)] flex-col justify-end pb-10 pt-[calc(var(--header-h)+2rem)] lg:pb-12">
        {back && (
          <Link
            href={back.href}
            className="mb-auto inline-flex items-center gap-2 self-start t-small text-on-print-muted hover:text-on-print"
          >
            <ArrowLeft size={16} aria-hidden />
            {back.label}
          </Link>
        )}
        <h1
          className={`mt-10 ${
            titleSize === "article"
              ? "max-w-[20ch] text-[clamp(2.1rem,1.4rem+2.4vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.034em] text-balance"
              : "t-h1 max-w-[13ch]"
          }`}
        >
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-[46ch] t-lead text-on-print-muted">{intro}</p>}
        {children && <div className="mt-9">{children}</div>}
        <Legende nom={specimen} className="mt-10 text-on-print-muted/80" />
      </div>
    </section>
  );
}
