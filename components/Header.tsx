"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { LamarckLogo } from "./LamarckLogo";
import { ThemeToggle } from "./ThemeToggle";
import { contactLabel, nav } from "@/lib/content";
import { estMaquette } from "@/lib/maquette";

export function Header() {
  const pathname = usePathname();
  // Le menu est lié à la page où il a été ouvert : il se referme de lui-même à la navigation.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenAt((typeof next === "function" ? next(open) : next) ? pathname : null);
  const [scrolled, setScrolled] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // En-tête transparent sur le tirage d'ouverture, bleu plein dès que la page défile (sans écouteur de scroll).
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div ref={sentinel} aria-hidden className="pointer-events-none absolute top-0 h-px w-px" />
      <header
        className={`on-print sticky top-0 z-40 text-on-print transition-colors duration-300 ${
          scrolled || open ? "bg-print" : "bg-transparent"
        }`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-8">
          <Link href="/" className="relative z-50 shrink-0 text-on-print" aria-label="Lamarck Group, accueil">
            <LamarckLogo className="h-6 w-auto sm:h-7" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-6 whitespace-nowrap xl:gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative py-2 text-[0.95rem] transition-colors hover:text-on-print ${
                      isActive(item.href) ? "text-on-print" : "text-on-print-muted"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span aria-hidden className="absolute inset-x-0 -bottom-px h-px bg-on-print" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/contact" className="btn btn-sm btn-light !hidden sm:ml-1 sm:!inline-flex">
              {contactLabel}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="relative z-50 -mr-2 grid size-11 place-items-center text-on-print lg:hidden"
            >
              {open ? <X size={24} weight="light" /> : <List size={24} weight="light" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] on-print z-30 overflow-y-auto bg-print text-on-print lg:hidden"
          >
            <nav aria-label="Navigation mobile" className={`wrap flex min-h-full flex-col justify-between pb-10 ${estMaquette ? "pt-24" : "pt-8"}`}>
              <ul className="space-y-1">
                {[{ href: "/", label: "Accueil" }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.04 * i, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      className={`block py-2 t-h2 ${
                        (item.href === "/" ? pathname === "/" : isActive(item.href)) ? "text-on-print" : "text-on-print-muted"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-light mt-10 self-start">
                {contactLabel}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
