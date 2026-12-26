"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "@phosphor-icons/react";

type Item = { title: string; meta?: string; content: string };

export function Accordion({ items, defaultOpen = -1 }: { items: Item[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number>(defaultOpen);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <ul className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <li key={item.title} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span>
                  <span className="t-h3 block transition-colors group-hover:text-accent">{item.title}</span>
                  {item.meta && <span className="mt-1 block t-small text-muted">{item.meta}</span>}
                </span>
                <Plus
                  size={22}
                  weight="light"
                  aria-hidden
                  className={`mt-1 shrink-0 text-muted transition-transform duration-300 ${
                    isOpen ? "rotate-45 text-ink" : ""
                  }`}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pb-7 text-muted">{item.content}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
