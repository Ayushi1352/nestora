import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";

/**
 * On the left a photo collage: the large facade photo with a brass outline peeking out behind its top-left corner, a
 * smaller handshake photo in a white frame over its bottom-right corner and a forest-green "15+ Years" card. On the
 * right the label, title, text, four strengths with brass checks and three numbers.
 * The collage is laid out in % of its own box: on phones and tablets a square under the text, from 1024px up exactly as
 * tall as the text column beside it.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`mx-auto grid max-w-[44rem] gap-12 sm:gap-14 lg:max-w-none lg:grid-cols-[48rem_1fr] lg:gap-[8rem] ${sidePadding}`}>
        <div data-reveal className="relative order-2 aspect-square w-full lg:order-1 lg:aspect-auto lg:h-full">
          <span aria-hidden="true" className="absolute left-0 top-0 h-[42%] w-[42%] rounded-2xl border-2 border-[var(--color-brass)] lg:rounded-[1.6rem] lg:border-[0.15rem]" />
          <div className="absolute bottom-[16%] left-[4%] top-[4%] w-[80%] overflow-hidden rounded-2xl shadow-[0_2rem_3.5rem_-2rem_var(--color-shadow-strong)] lg:rounded-[1.6rem]">
            <Image src={data.primaryImage} alt={data.primaryImageAlt} fill quality={85} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 35rem, 80vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 h-[38%] w-[50%] overflow-hidden rounded-2xl border-[0.35rem] border-[var(--color-white)] shadow-[0_2rem_3rem_-1.6rem_var(--color-shadow-strong)] lg:rounded-[1.4rem] lg:border-[0.6rem]">
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill quality={85} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 22rem, 50vw" className="object-cover" />
          </div>
          <p className="absolute right-[2%] top-[10%] flex flex-col rounded-2xl bg-[var(--color-forest)] px-4 py-3 shadow-[0_1.6rem_3rem_-1.6rem_var(--color-shadow-strong)] sm:px-6 sm:py-5 lg:rounded-[1.4rem] lg:px-[2.2rem] lg:py-[1.9rem]">
            <span className="font-display text-[2rem] font-semibold leading-none text-[var(--color-brass-light)] sm:text-[2.6rem] lg:text-[4.4rem]">{data.badge.value}</span>
            <span className="mt-1.5 whitespace-pre-line font-sans text-[0.78rem] font-semibold leading-snug text-[var(--color-white-85)] sm:text-[0.9rem] lg:mt-[0.7rem] lg:text-[1.3rem]">
              {data.badge.label}
            </span>
          </p>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <SectionTitle data={data} align="left" breakAccent />

          <ul data-reveal aria-label={data.pointsLabel} className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-[2.4rem] lg:gap-x-[2rem] lg:gap-y-[1.2rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-center gap-3 font-sans text-[0.98rem] font-semibold text-[var(--color-forest-ink)] lg:gap-[1rem] lg:text-[1.5rem]">
                <Icon name="TbCircleCheck" className="size-5 shrink-0 text-[var(--color-brass)] lg:size-[1.9rem]" strokeWidth={2} />
                {point}
              </li>
            ))}
          </ul>

          <dl data-reveal className="mt-8 grid grid-cols-3 border-y border-[var(--color-border)] py-5 lg:mt-[2.4rem] lg:border-y-[0.0625rem] lg:py-[1.8rem]">
            {data.stats.map((stat, index) => (
              <div key={stat.id} className={`flex flex-col-reverse ${index > 0 ? "border-l border-[var(--color-border)] pl-3 sm:pl-6 lg:border-l-[0.0625rem] lg:pl-[2.6rem]" : ""}`}>
                <dt className="mt-1 font-sans text-[0.78rem] font-medium text-[var(--color-text-soft)] sm:text-[0.9rem] lg:mt-[0.5rem] lg:text-[1.3rem]">{stat.label}</dt>
                <dd className="font-display text-[1.6rem] font-semibold leading-none text-[var(--color-forest-ink)] sm:text-[2.1rem] lg:text-[3.6rem]">{stat.value}</dd>
              </div>
            ))}
          </dl>

        </div>
      </div>
    </section>
  );
};
