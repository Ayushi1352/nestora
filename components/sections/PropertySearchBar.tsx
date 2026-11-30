"use client";

import type { FormEvent } from "react";
import type { SearchData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass } from "@/components/ui/buttonStyles";
import { sendPropertySearch } from "@/components/ui/propertySearch";
import { sectionId } from "@/components/ui/useActiveSection";

/**
 * The white search card of the hero: location, property type and buy/rent, then the brass "Search" button. Searching
 * filters the listings and scrolls down to them (templates.json → search.resultsUrl). Phones and tablets: two per row (the button beside the last field);
 * from 1024px up one row.
 */
export const PropertySearchBar = ({ data }: { data: SearchData }) => {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "");
    sendPropertySearch({ city: value("city"), category: value("category"), status: value("status") });
    document.getElementById(sectionId(data.resultsUrl))?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <form
      role="search"
      aria-label={data.label}
      onSubmit={onSubmit}
      className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[var(--color-white)] p-2 shadow-[0_2rem_4rem_-1.6rem_var(--color-shadow-dark)] sm:gap-2 sm:p-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:gap-0 lg:rounded-[1.4rem] lg:p-[1.1rem]"
    >
      {data.fields.map((field, index) => (
        <label
          key={field.id}
          className={`group relative flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors sm:px-3 sm:py-2.5 hover:bg-[var(--color-bg-sage)] lg:gap-[1.2rem] lg:rounded-[0.9rem] lg:px-[1.8rem] lg:py-[0.9rem] ${
            index > 0 ? "lg:before:absolute lg:before:inset-y-[1.2rem] lg:before:left-0 lg:before:w-[0.0625rem] lg:before:bg-[var(--color-border-strong)]" : ""
          }`}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-brass-soft)] max-sm:hidden text-[var(--color-brass-deep)] lg:size-[3.6rem]">
            <Icon name={field.icon} className="size-5 lg:size-[1.7rem]" strokeWidth={1.8} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-sans text-[0.66rem] font-bold uppercase tracking-[0.12em] sm:text-[0.72rem] sm:tracking-[0.14em] text-[var(--color-text-muted)] lg:text-[1.05rem]">{field.label}</span>
            <span className="relative mt-0.5 lg:mt-[0.3rem]">
              <select
                name={field.id}
                defaultValue=""
                className="w-full appearance-none bg-transparent pr-7 font-sans text-[0.98rem] font-bold text-[var(--color-forest-ink)] outline-none max-sm:text-[0.92rem] lg:pr-[2.4rem] lg:text-[1.45rem]"
              >
                {field.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Icon name="TbChevronDown" className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-[var(--color-text-muted)] lg:size-[1.4rem]" strokeWidth={2} />
            </span>
          </span>
        </label>
      ))}
      <button type="submit" className={`${buttonClass} h-auto min-h-12 gap-2 rounded-xl px-4 text-base sm:px-8 lg:ml-[1rem] lg:h-auto lg:gap-[0.9rem] lg:rounded-[0.9rem] lg:px-[3.2rem] lg:text-[1.5rem]`}>
        <Icon name="TbSearch" className="size-5 lg:size-[1.7rem]" strokeWidth={2.2} />
        {data.button}
        <Icon name="TbArrowRight" className={`${buttonArrow} size-4 lg:size-[1.5rem]`} strokeWidth={2.2} />
      </button>
    </form>
  );
};
