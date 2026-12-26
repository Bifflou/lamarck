import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero
      title="Page introuvable"
      intro="Cette adresse ne correspond à aucune page du site. Vérifiez-la ou repartez de l'accueil."
      specimen="spec-coquille"
      placement="right-[-2%] top-[56%] w-[42%] -translate-y-1/2"
    >
      <Link href="/" className="btn btn-light">
        Retour à l&apos;accueil
      </Link>
    </PageHero>
  );
}
