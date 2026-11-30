"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { PropertiesData, PropertyItem } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { emptySearch, PROPERTY_SEARCH_EVENT, type PropertySearch } from "@/components/ui/propertySearch";

const matches = (item: PropertyItem, search: PropertySearch) =>
  (!search.category || item.category === search.category) && (!search.city || item.city === search.city) && (!search.status || item.status === search.status);

/**
 * A white card: the photo with the "For Sale" / "For Rent" tag, the price on a dark fade at its bottom, then the name,
 * the location, three details and an "Enquire" link. On hover the card lifts and the photo zooms in a little.
 * Cards that appear after a filter change fade in (@starting-style).
 */
const PropertyCard = ({ item, detailsLabel, detailsUrl }: { item: PropertyItem; detailsLabel: string; detailsUrl: string }) => (
  <li className={`group flex flex-col overflow-hidden rounded-2xl bg-[var(--color-white)] shadow-[0_1.4rem_3rem_-2rem_var(--color-shadow-strong)] transition-[opacity,transform,box-shadow] duration-500 starting:translate-y-4 starting:opacity-0 hover:-translate-y-1.5 hover:shadow-[0_2.4rem_4rem_-2.4rem_var(--color-shadow-strong)] lg:rounded-[1.4rem]`}>
    <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[25rem]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        quality={85}
        sizes="(min-width: 1024px) 28vw, (min-width: 768px) 46vw, 92vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,var(--color-photo-fade),transparent)]" />
      <span
        className={`absolute left-4 top-4 rounded-full px-3.5 py-1.5 font-sans text-[0.75rem] font-bold uppercase tracking-[0.08em] text-[var(--color-white)] lg:left-[1.5rem] lg:top-[1.5rem] lg:px-[1.2rem] lg:py-[0.55rem] lg:text-[1.05rem] ${
          item.status === "rent" ? "bg-[var(--color-forest)]" : "bg-[var(--color-brass)]"
        }`}
      >
        {item.statusLabel}
      </span>
      <p className="absolute bottom-4 left-4 font-display text-[1.6rem] font-semibold leading-none text-[var(--color-white)] lg:bottom-[1.5rem] lg:left-[1.8rem] lg:text-[2.6rem]">
        {item.price}
        {item.priceSuffix && <span className="ml-1 font-sans text-[0.9rem] font-medium text-[var(--color-white-85)] lg:ml-[0.4rem] lg:text-[1.3rem]">{item.priceSuffix}</span>}
      </p>
    </div>

    <div className="flex flex-1 flex-col px-5 pb-5 pt-5 lg:px-[1.8rem] lg:pb-[1.6rem] lg:pt-[1.7rem]">
      <h3 className="font-display text-[1.3rem] font-semibold leading-tight text-[var(--color-forest-ink)] lg:text-[2.1rem]">{item.title}</h3>
      <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[0.9rem] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:gap-[0.5rem] lg:text-[1.3rem]">
        <Icon name="TbMapPin" className="size-4 shrink-0 text-[var(--color-brass-deep)] lg:size-[1.5rem]" strokeWidth={1.8} />
        {item.location}
      </p>
      <ul className="mb-5 mt-4 flex flex-wrap gap-2 lg:mb-[1.6rem] lg:mt-[1.4rem] lg:gap-[0.7rem]">
        {item.features.map((feature) => (
          <li
            key={feature.id}
            className="flex items-center gap-1.5 rounded-full bg-[var(--color-bg-sage)] px-3 py-1.5 font-sans text-[0.8rem] font-semibold text-[var(--color-forest)] lg:gap-[0.5rem] lg:px-[1rem] lg:py-[0.55rem] lg:text-[1.15rem]"
          >
            <Icon name={feature.icon} className="size-4 shrink-0 lg:size-[1.4rem]" strokeWidth={1.7} />
            {feature.text}
          </li>
        ))}
      </ul>
      <a
        href={detailsUrl}
        className="mt-auto flex items-center justify-between border-t border-[var(--color-border)] pt-4 font-sans text-[0.92rem] font-bold text-[var(--color-forest)] transition-colors hover:text-[var(--color-brass-deep)] lg:border-t-[0.0625rem] lg:pt-[1.4rem] lg:text-[1.3rem]"
      >
        {detailsLabel}
        <span className="sr-only">: {item.title}</span>
        <span className="grid size-9 place-items-center rounded-full bg-[var(--color-forest)] text-[var(--color-white)] transition-[background-color,transform] duration-300 group-hover:rotate-45 group-hover:bg-[var(--color-brass)] lg:size-[3rem]">
          <Icon name="TbArrowUpRight" className="size-4 lg:size-[1.4rem]" strokeWidth={2.2} />
        </span>
      </a>
    </div>
  </li>
);

/** Heading and the grid of property cards, filtered by the hero's search */
export const PropertyListings = ({ data }: { data: PropertiesData }) => {
  const [search, setSearch] = useState<PropertySearch>(emptySearch);

  // the hero's search sets every filter at once
  useEffect(() => {
    const onSearch = (event: Event) => setSearch((event as CustomEvent<PropertySearch>).detail);
    window.addEventListener(PROPERTY_SEARCH_EVENT, onSearch);
    return () => window.removeEventListener(PROPERTY_SEARCH_EVENT, onSearch);
  }, []);

  const items = data.items.filter((item) => matches(item, search));
  const narrowed = search.city !== "" || search.category !== "" || search.status !== "";

  return (
    <>
      <SectionTitle data={data} className={sidePadding} />

      {items.length > 0 ? (
        <ul className={`mx-auto mt-10 grid max-w-[30rem] gap-6 sm:max-w-[34rem] md:max-w-none md:grid-cols-2 md:gap-5 lg:mt-[4.5rem] lg:grid-cols-3 lg:gap-[2.4rem] ${sidePadding}`}>
          {items.map((item) => (
            <PropertyCard key={item.id} item={item} detailsLabel={data.detailsLabel} detailsUrl={data.detailsUrl} />
          ))}
        </ul>
      ) : (
        <p className={`mx-auto mt-10 max-w-[44rem] text-center font-sans text-base text-[var(--color-text-soft)] lg:mt-[4.5rem] lg:max-w-[60rem] lg:text-[1.5rem] ${sidePadding}`}>
          {data.emptyText}
        </p>
      )}

      {(narrowed || items.length === 0) && (
        <div className="mt-8 flex justify-center lg:mt-[3rem]">
          <button
            type="button"
            onClick={() => setSearch(emptySearch)}
            className="rounded-full border border-[var(--color-forest)] px-5 py-2.5 font-sans text-[0.92rem] font-bold text-[var(--color-forest)] transition-colors hover:bg-[var(--color-forest)] hover:text-[var(--color-white)] lg:border-[0.125rem] lg:px-[2rem] lg:py-[1rem] lg:text-[1.3rem]"
          >
            {data.resetLabel}
          </button>
        </div>
      )}
    </>
  );
};
