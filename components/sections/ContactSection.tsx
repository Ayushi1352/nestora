import type { CompanyData, ContactData, EnquiryFormData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

const external = (url: string) => (url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/**
 * On sage, one large rounded card in two parts: on the left a forest-green panel with the heading and the phone,
 * e-mail, address and hours (brass icons in rings; two per row from 1024px up), with two faint brass circles in its corner; on the right, on white,
 * the consultation form. Phones and tablets: the panel above the form.
 */
export const ContactSection = ({ data, form, company }: { data?: ContactData; form?: EnquiryFormData; company: CompanyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-sage)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <div
          data-reveal
          className="mx-auto grid max-w-[44rem] overflow-hidden rounded-3xl bg-[var(--color-white)] shadow-[0_2.4rem_5rem_-3rem_var(--color-shadow-strong)] lg:max-w-none lg:grid-cols-[52rem_1fr] lg:rounded-[2rem]"
        >
          <div className="relative isolate overflow-hidden bg-[var(--color-forest)] p-6 sm:p-10 lg:p-[3.4rem]">
            <span aria-hidden="true" className="absolute -bottom-24 -right-24 -z-10 size-64 rounded-full border border-[var(--color-brass)] opacity-30 lg:-bottom-[9rem] lg:-right-[9rem] lg:size-[26rem] lg:border-[0.125rem]" />
            <span aria-hidden="true" className="absolute -bottom-12 -right-12 -z-10 size-40 rounded-full bg-[var(--color-brass)] opacity-15 lg:-bottom-[5rem] lg:-right-[5rem] lg:size-[16rem]" />

            <SectionTitle data={data} align="left" tone="light" breakAccent />

            <ul className="mt-8 grid gap-4 lg:mt-[2.6rem] lg:grid-cols-2 lg:gap-x-[2rem] lg:gap-y-[1.8rem]">
              {company.contactItems.map((item) => {
                const content = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-white-20)] text-[var(--color-brass-light)] transition-colors duration-300 group-hover:border-[var(--color-brass)] group-hover:bg-[var(--color-brass)] group-hover:text-[var(--color-white)] lg:size-[3.4rem] lg:border-[0.0625rem]">
                      <Icon name={item.icon} className="size-5 lg:size-[1.6rem]" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-sans text-[0.8rem] text-[var(--color-white-70)] lg:text-[1.2rem]">{item.title}</span>
                      <span className="block whitespace-pre-line font-sans text-[0.95rem] font-semibold text-[var(--color-white)] lg:mt-[0.2rem] lg:text-[1.2rem] lg:leading-[1.8rem]">{item.lines.join("\n")}</span>
                    </span>
                  </>
                );
                return (
                  <li key={item.id}>
                    {item.url ? (
                      <a href={item.url} {...external(item.url)} className="group flex items-start gap-4 lg:gap-[1rem]">
                        {content}
                      </a>
                    ) : (
                      <p className="group flex items-start gap-4 lg:gap-[1rem]">{content}</p>
                    )}
                  </li>
                );
              })}
            </ul>

          </div>

          <div className="p-6 sm:p-10 lg:px-[4.2rem] lg:py-[3.4rem]">
            <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-[var(--color-forest-ink)] sm:text-[1.9rem] lg:text-[2.6rem]">{data.form.title}</h3>
            {form && <EnquiryForm data={form} />}
          </div>
        </div>
      </div>
    </section>
  );
};
