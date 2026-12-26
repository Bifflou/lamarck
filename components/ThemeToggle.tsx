"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { THEME_KEY } from "@/lib/theme";

/**
 * Bascule clair / sombre. Par défaut, le site suit le réglage du système ;
 * un clic fixe le thème inverse et le mémorise. L'icône et le libellé sont
 * choisis en CSS (.only-light / .only-dark), donc identiques côté serveur et client.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";

    const apply = () => {
      root.dataset.theme = next;
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && "startViewTransition" in document) {
      document.startViewTransition(apply);
    } else {
      apply();
    }

    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la visite en cours.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="relative z-50 grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10"
    >
      <span className="only-light items-center">
        <Moon size={20} weight="regular" aria-hidden />
        <span className="sr-only">Passer en mode sombre</span>
      </span>
      <span className="only-dark items-center">
        <Sun size={20} weight="regular" aria-hidden />
        <span className="sr-only">Passer en mode clair</span>
      </span>
    </button>
  );
}
