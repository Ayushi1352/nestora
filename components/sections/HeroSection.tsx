import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { sidePadding } from "@/components/ui/sectionSpace";
import { buttonArrow, buttonClass, buttonSize, ghostButtonClass } from "@/components/ui/buttonStyles";
import { PropertySearchBar } from "@/components/sections/PropertySearchBar";

/**
 * Full-screen photo of the villa at dusk under a forest-green veil (darker on the left), the transparent header on top.
 * On the left: a glassy badge, the two-line title ("Yours" in brass italic), the text and two buttons; along the
 * bottom the white property search card. Phones and tablets: the same, stacked and compact, with the search card under
 * the text (phones show only the main button).
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;
  const titleLines = data.titleTop.split("\n");

  return (
    <section id={data.id} className="relative isolate overflow-hidden bg-[var(--color-forest-deep)] lg:h-[58rem]">
      <Image src={data.image} alt={data.imageAlt} fill preload quality={80} sizes="100vw" className="-z-10 object-cover object-[60%_center]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,35,31,0.55)_0%,rgba(16,35,31,0.72)_100%)] lg:bg-[linear-gradient(90deg,rgba(16,35,31,0.88)_0%,rgba(16,35,31,0.62)_42%,rgba(16,35,31,0.12)_78%),linear-gradient(0deg,rgba(16,35,31,0.65)_0%,rgba(16,35,31,0)_40%)]"
      />

      <div className={`pb-6 pt-[5.75rem] sm:pb-10 sm:pt-[7.5rem] lg:pb-0 lg:pt-[10rem] ${sidePadding}`}>
        <div data-reveal className="max-w-[40rem] lg:max-w-[70rem]">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-white-20)] bg-[var(--color-white-12)] px-4 py-2 font-sans text-[0.8rem] font-semibold text-[var(--color-white)] backdrop-blur-md max-sm:py-1.5 max-sm:text-[0.74rem] sm:text-[0.88rem] lg:gap-[0.8rem] lg:border-[0.0625rem] lg:px-[1.5rem] lg:py-[0.8rem] lg:text-[1.25rem]">
            <Icon name="TbCircleCheck" className="size-4 text-[var(--color-brass-light)] lg:size-[1.5rem]" strokeWidth={2} />
            {data.badge}
          </p>
          <h1 className="mt-4 font-display text-[length:min(2.4rem,calc((100vw-2rem)/8.6))] font-semibold leading-[1.1] text-[var(--color-white)] sm:mt-5 sm:text-[3.4rem] lg:mt-[2rem] lg:text-[5.6rem] lg:leading-[6.4rem]">
            {titleLines.map((line, index) => (
              <span key={line} className="block">
                {line}
                {index === titleLines.length - 1 && (
                  <>
                    {" "}
                    <em className="font-medium italic text-[var(--color-brass-light)]">{data.titleAccent}</em>
                  </>
                )}
              </span>
            ))}
          </h1>
          {/* the line breaks (\n in the JSON) are kept from 640px up */}
          <p className="mt-3 font-sans text-[0.95rem] leading-[1.6] text-[var(--color-white-85)] sm:mt-4 sm:whitespace-pre-line sm:text-[1.05rem] lg:mt-[1.6rem] lg:text-[1.55rem] lg:leading-[2.5rem]">
            {data.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-6 lg:mt-[2.4rem] lg:gap-[1.2rem]">
            <a href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
              {data.primaryButton.text}
              <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
            </a>
            <a href={data.secondaryButton.url} className={`${ghostButtonClass} ${buttonSize} rounded-full max-sm:hidden`}>
              {data.secondaryButton.icon && <Icon name={data.secondaryButton.icon} className="size-5 lg:size-[1.5rem]" strokeWidth={2} />}
              {data.secondaryButton.text}
            </a>
          </div>
        </div>

        <div data-reveal className="mt-6 sm:mt-8 lg:absolute lg:inset-x-[8rem] lg:bottom-[3.5rem] lg:mt-0">
          <PropertySearchBar data={data.search} />
        </div>
      </div>
    </section>
  );
};
