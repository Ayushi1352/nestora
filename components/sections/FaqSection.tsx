import Image from "next/image";
import type { CompanyData, FaqData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

/**
 * On the left a photo with a forest-green "Still have a question?" card over its bottom and a call button; on the
 * right the heading and the questions (the first one open). From 1024px up the photo is exactly as tall as the heading
 * and questions beside it (it follows them when an answer opens). Phones and tablets: the heading and questions first,
 * the photo card after them.
 */
export const FaqSection = ({ data, company }: { data?: FaqData; company: CompanyData }) => {
  if (!data) return null;
  // the call button uses the company phone number, so it is set in one place only
  const contact = company.contactItems.find((item) => item.id === data.help.button.contactId);

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`mx-auto grid max-w-[44rem] gap-10 lg:max-w-none lg:grid-cols-[38rem_1fr] lg:gap-[6rem] ${sidePadding}`}>
        <div data-reveal className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/10] lg:order-1 lg:aspect-auto lg:h-full lg:rounded-[1.6rem]">
          <Image src={data.image} alt={data.imageAlt} fill quality={85} sizes="(min-width: 1024px) 34vw, (min-width: 640px) 42rem, 92vw" className="object-cover" />
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[var(--color-forest-glass)] p-5 backdrop-blur-sm sm:inset-x-5 sm:bottom-5 lg:inset-x-[1.6rem] lg:bottom-[1.6rem] lg:rounded-[1.2rem] lg:p-[2.2rem]">
            <p className="font-display text-[1.3rem] font-semibold text-[var(--color-white)] lg:text-[2.1rem]">{data.help.title}</p>
            <p className="mt-1 font-sans text-[0.9rem] text-[var(--color-white-70)] lg:mt-[0.5rem] lg:text-[1.3rem]">{data.help.text}</p>
            <a
              href={contact?.url}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--color-brass)] px-5 py-2.5 font-sans text-[0.92rem] font-bold text-[var(--color-white)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-brass-deep)] lg:mt-[1.6rem] lg:gap-[0.7rem] lg:px-[1.8rem] lg:py-[1rem] lg:text-[1.3rem]"
            >
              {data.help.button.icon && <Icon name={data.help.button.icon} className="size-4 lg:size-[1.5rem]" strokeWidth={2} />}
              {fill(data.help.button.text, { phone: contact?.value ?? "" })}
            </a>
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <SectionTitle data={data} align="left" />
          <FaqAccordion items={data.items} />
        </div>
      </div>
    </section>
  );
};
