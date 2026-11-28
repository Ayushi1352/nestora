"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/**
 * The questions as cards separated by thin lines. One answer is open at a time (the first one to start with): its card
 * turns soft sage and the answer slides open under the question (grid row 0fr → 1fr, so it opens at its own height).
 * The round +/− button turns forest green when open.
 */
export const FaqAccordion = ({ items }: { items: FaqItem[] }) => {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  return (
    <ul data-reveal className="mt-8 flex flex-col gap-3 lg:mt-[2.4rem] lg:gap-[0.8rem]">
      {items.map((item) => {
        const expanded = open === item.id;
        const buttonId = `${baseId}-${item.id}-question`;
        const panelId = `${baseId}-${item.id}-answer`;
        return (
          <li
            key={item.id}
            className={`rounded-2xl border transition-[background-color,border-color] duration-300 lg:rounded-[1.2rem] lg:border-[0.0625rem] ${
              expanded ? "border-transparent bg-[var(--color-bg-sage)]" : "border-[var(--color-border)] bg-[var(--color-white)] hover:border-[var(--color-brass-light)]"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : item.id)}
                className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-[1rem] font-bold leading-snug text-[var(--color-forest-ink)] sm:text-[1.06rem] lg:gap-[2rem] lg:px-[2.2rem] lg:py-[1.25rem] lg:text-[1.5rem]"
              >
                {item.question}
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 lg:size-[2.8rem] lg:border-[0.0625rem] ${
                    expanded
                      ? "border-[var(--color-forest)] bg-[var(--color-forest)] text-[var(--color-white)]"
                      : "border-[var(--color-border-strong)] text-[var(--color-forest)] group-hover:border-[var(--color-brass)] group-hover:text-[var(--color-brass-deep)]"
                  }`}
                >
                  <Icon name={expanded ? "TbMinus" : "TbPlus"} className="size-4 lg:size-[1.4rem]" strokeWidth={2.2} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className={`min-h-0 overflow-hidden transition-[visibility] duration-500 ${expanded ? "visible" : "invisible"}`}>
                <p className="px-5 pb-5 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] lg:px-[2.2rem] lg:pb-[1.6rem] lg:pr-[7rem] lg:text-[1.35rem] lg:leading-[2.2rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
