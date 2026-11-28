import type { PropertiesData } from "@/types/templates.types";
import { scrollMargin, sectionSpace } from "@/components/ui/sectionSpace";
import { PropertyListings } from "@/components/sections/PropertyListings";

/**
 * On a soft sage band: the heading, then the three property cards in a row from 1024px up (two per row on tablets,
 * one on phones). The hero's search filters the cards.
 */
export const PropertiesSection = ({ data }: { data?: PropertiesData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-sage)] ${scrollMargin} ${sectionSpace}`}>
      <PropertyListings data={data} />
    </section>
  );
};
