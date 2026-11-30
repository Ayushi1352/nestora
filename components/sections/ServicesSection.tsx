import type { ServicesData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A deep forest-green band with a faint grid of lines: the centred heading in white, then three cards with a thin light
 * border: the brass icon in a ring, a large outlined number, the service's name, its text and a "Get started" link.
 * On hover the card lights up with a brass border and the icon fills.
 * Phones: one card per row; tablets: two (the third under the first); from 1024px up: three in a row.
 */
export const ServicesSection = ({ data }: { data?: ServicesData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`relative isolate overflow-hidden bg-[var(--color-forest-deep)] ${scrollMargin} ${sectionSpace}`}>
      {/* faint architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(var(--color-white)_1px,transparent_1px),linear-gradient(90deg,var(--color-white)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)] lg:[background-size:6rem_6rem]"
      />
      <SectionTitle data={data} tone="light" className={sidePadding} />

      <ul className={`mx-auto mt-10 grid max-w-[30rem] gap-4 md:max-w-none md:grid-cols-2 md:gap-5 lg:mt-[3.5rem] lg:grid-cols-3 lg:gap-[2rem] ${sidePadding}`}>
        {data.items.map((item, index) => (
          <li
            key={item.id}
            data-reveal
            data-reveal-delay={(index % 3) * 80}
            className={`group relative flex flex-col rounded-2xl border border-[var(--color-white-12)] bg-[var(--color-white-3)] p-6 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--color-brass)] hover:bg-[var(--color-white-6)] lg:rounded-[1.4rem] lg:border-[0.0625rem] lg:p-[2.4rem]`}
          >
            <div className="flex items-start justify-between">
              <span className="grid size-14 place-items-center rounded-full border border-[var(--color-brass)] text-[var(--color-brass-light)] transition-colors duration-300 group-hover:bg-[var(--color-brass)] group-hover:text-[var(--color-forest-deep)] lg:size-[5.4rem] lg:border-[0.125rem]">
                <Icon name={item.icon} className="size-7 lg:size-[2.6rem]" strokeWidth={1.5} />
              </span>
              <span
                aria-hidden="true"
                className="font-display text-[2.6rem] font-semibold leading-none text-transparent [-webkit-text-stroke:1px_var(--color-white-20)] lg:text-[4.6rem] lg:[-webkit-text-stroke:0.0625rem_var(--color-white-20)]"
              >
                {pad(index + 1)}
              </span>
            </div>
            <h3 className="mt-6 font-display text-[1.4rem] font-semibold text-[var(--color-white)] lg:mt-[1.8rem] lg:text-[2.2rem]">{item.title}</h3>
            <p className="mt-2 flex-1 font-sans text-[0.95rem] leading-[1.65] text-[var(--color-white-70)] lg:mt-[0.9rem] lg:text-[1.4rem] lg:leading-[2.2rem]">{item.description}</p>
            <a
              href={data.linkUrl}
              className="mt-5 inline-flex items-center gap-2 self-start font-sans text-[0.9rem] font-bold text-[var(--color-brass-light)] transition-colors hover:text-[var(--color-white)] lg:mt-[1.4rem] lg:gap-[0.6rem] lg:text-[1.3rem]"
            >
              {data.linkLabel}
              <span className="sr-only">: {item.title}</span>
              <Icon name="TbArrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-1 lg:size-[1.4rem]" strokeWidth={2.2} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
