import Image from "next/image";
import chargeur from "@/lib/image-loader";
import { planches, source, type NomPlanche } from "@/lib/planches";

type Props = {
  nom: NomPlanche;
  className?: string;
  sizes?: string;
  /** Image visible dès l'ouverture de la page. */
  priority?: boolean;
  style?: React.CSSProperties;
  /** Texte alternatif ; vide quand la planche est décorative. */
  alt?: string;
};

/** Planche en négatif (trait blanc) : à poser sur une surface .print. */
export function Planche({ nom, className = "", sizes = "50vw", priority, style, alt = "" }: Props) {
  const p = planches[nom];
  return (
    <Image
      src={`/planches/${nom}.webp`}
      width={p.w}
      height={p.h}
      alt={alt}
      sizes={sizes}
      preload={priority}
      style={{ "--r": (p.w / p.h).toFixed(3), ...style } as React.CSSProperties}
      className={`h-auto max-w-none select-none ${className}`}
    />
  );
}

/** Planche en positif (trait bleu sur papier) : suit la couleur d'accent du thème. */
export function PlanchePositive({ nom, className = "" }: { nom: NomPlanche; className?: string }) {
  const p = planches[nom];
  return (
    <div
      aria-hidden
      className={`positif ${className}`}
      style={
        {
          aspectRatio: `${p.w} / ${p.h}`,
          "--planche": `url("${chargeur({ src: `/planches/${nom}.webp`, width: 1200 })}")`,
        } as React.CSSProperties
      }
    />
  );
}

/** Légende de musée : le nom du spécimen et l'ouvrage d'origine. */
export function Legende({ nom, className = "" }: { nom: NomPlanche; className?: string }) {
  return (
    <p className={`t-legende ${className}`}>
      {planches[nom].nom}. {source}.
    </p>
  );
}
