import type { TestimonialsData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";

/** "Neha Kapoor" → "NK" */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/**
 * On sage: the heading on the left with the overall rating card beside it (from 1024px up), then three review cards: a
 * brass quote mark, five stars, the review, and the client's initials, name and role. Phones: the cards scroll sideways
 * (snapping one at a time); tablets: two per row (the third under the first); from 1024px up a row of three.
 */
export const TestimonialsSection = ({ data }: { data?: TestimonialsData }) => {
  if (!data) return null;
  // the overall rating ("4.9") rounded to whole stars
  const ratingStars = Math.round(Number(data.rating.value));

  return (
    <section id={data.id} className={`bg-[var(--color-bg-sage)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-[4rem] ${sidePadding}`}>
        <SectionTitle data={data} align="left" />
        <div data-reveal className="flex items-center gap-4 self-start rounded-2xl bg-[var(--color-white)] px-5 py-4 shadow-[0_1.4rem_3rem_-2.2rem_var(--color-shadow-strong)] lg:shrink-0 lg:self-auto lg:gap-[1.6rem] lg:rounded-[1.4rem] lg:px-[2.2rem] lg:py-[1.8rem]">
          <span className="font-display text-[2.6rem] font-semibold leading-none text-[var(--color-forest-ink)] lg:text-[4.4rem]">{data.rating.value}</span>
          <span>
            <span className="flex gap-0.5 text-[var(--color-brass)] lg:gap-[0.3rem]" role="img" aria-label={fill(data.ratingLabel, { stars: data.rating.value })}>
              {Array.from({ length: ratingStars }, (_, n) => (
                <Icon key={n} name="FaStar" className="size-4 lg:size-[1.4rem]" />
              ))}
            </span>
            <span className="mt-1 block font-sans text-[0.82rem] font-medium text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:text-[1.2rem]">{data.rating.label}</span>
          </span>
        </div>
      </div>

      {/* phones: a sideways scroller that snaps card by card (the side padding becomes scroll padding); its bottom
          padding keeps the cards' shadow from being cut and sits inside the section's own space (-mb-4), so the gap
          below this section stays the same as between the others */}
      <ul
        className={`-mb-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 pb-4 sm:scroll-px-6 md:mb-0 md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-3 lg:mt-[3.5rem] lg:gap-[2rem] ${sidePadding}`}
      >
        {data.items.map((item, index) => (
          <li
            key={item.id}
            data-reveal
            data-reveal-delay={index * 90}
            className={`flex w-[85%] shrink-0 snap-start flex-col rounded-2xl bg-[var(--color-white)] p-6 shadow-[0_1.4rem_3rem_-2.2rem_var(--color-shadow-strong)] transition-transform duration-300 hover:-translate-y-1 sm:w-[60%] md:w-auto lg:rounded-[1.4rem] lg:p-[2.4rem]`}
          >
            <figure className="flex h-full flex-col">
              <div className="flex items-center justify-between">
                <Icon name="TbQuote" className="size-10 text-[var(--color-brass)] lg:size-[3rem]" strokeWidth={1.4} />
                <span className="flex gap-0.5 text-[var(--color-brass)] lg:gap-[0.3rem]" role="img" aria-label={fill(data.ratingLabel, { stars: item.stars })}>
                  {Array.from({ length: item.stars }, (_, n) => (
                    <Icon key={n} name="FaStar" className="size-3.5 lg:size-[1.3rem]" />
                  ))}
                </span>
              </div>
              <blockquote className="mt-4 flex-1 font-sans text-[0.98rem] leading-[1.7] text-[var(--color-text)] lg:mt-[1.2rem] lg:text-[1.4rem] lg:leading-[2.25rem]">“{item.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--color-border)] pt-5 lg:mt-[1.6rem] lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[1.4rem]">
                <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-forest)] font-display text-[1.05rem] font-semibold text-[var(--color-brass-light)] lg:size-[4rem] lg:text-[1.5rem]">
                  {initials(item.name)}
                </span>
                <span className="min-w-0">
                  <span className="block font-sans text-[1rem] font-bold text-[var(--color-forest-ink)] lg:text-[1.5rem]">{item.name}</span>
                  <span className="block font-sans text-[0.85rem] text-[var(--color-text-muted)] lg:mt-[0.2rem] lg:text-[1.25rem]">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
};
