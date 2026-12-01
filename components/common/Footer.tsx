import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { fill } from "@/components/ui/text";
import { sectionSpaceTop } from "@/components/ui/sectionSpace";

/** Fills `{year}` in the copyright line; cached so the footer can still be prerendered. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

const external = (url: string) => (url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/**
 * Deep forest green: the light logo, a short line about the company and the social links; two columns of the header
 * menu's links (`links`, split by templates.json → Footer.linkGroups); the contact details; then a thin line and the
 * copyright, centred.
 * Phones: the brand block, the two link columns side by side, then the contact details; from 768px up all four
 * blocks in one row, each as wide as its content, with the leftover width shared equally between them.
 */
export const Footer = async ({ data, company, links = [] }: { data?: FooterData; company: CompanyData; links?: LinkItem[] }) => {
  if (!data) return null;
  const contactItems = data.contactIds.flatMap((id) => company.contactItems.filter((item) => item.id === id));
  const [copyrightStart, copyrightEnd = ""] = fill(data.copyrightText, { year: await currentYear() }).split("{poweredBy}");
  const heading = "font-display text-[1.2rem] font-semibold text-[var(--color-white)] lg:text-[1.9rem]";
  const linkClass = "font-sans text-[0.95rem] text-[var(--color-white-70)] transition-colors hover:text-[var(--color-brass-light)] lg:text-[1.35rem]";

  return (
    <footer className="bg-[var(--color-forest-deep)] text-[var(--color-white)]">
      <div className={`grid grid-cols-2 gap-x-6 gap-y-8 px-4 pb-8 sm:px-6 md:flex md:justify-between md:px-8 lg:gap-x-[6rem] lg:px-[8rem] lg:pb-[3rem] ${sectionSpaceTop}`}>
        <div className="col-span-2 md:w-[calc((100%-4.5rem)*0.28)] md:shrink-0 lg:w-[24rem]">
          <a href={data.logoUrl} aria-label={data.homeLabel} className="inline-block transition-opacity hover:opacity-85">
            <Logo company={company} tone="light" className="text-[1.15rem] lg:text-[1.9rem]" />
          </a>
          <p className="mt-4 max-w-[24rem] font-sans text-[0.95rem] leading-[1.7] text-[var(--color-white-70)] lg:mt-[1.4rem] lg:max-w-[34rem] lg:text-[1.35rem] lg:leading-[2.2rem]">{data.description}</p>
          <ul aria-label={data.socialLabel} className="mt-5 flex gap-3 lg:mt-[1.6rem] lg:gap-[0.9rem]">
            {data.socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  {...external(link.url)}
                  aria-label={link.label}
                  className="grid size-10 place-items-center rounded-full border border-[var(--color-white-20)] text-[var(--color-white)] transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--color-brass)] hover:bg-[var(--color-brass)] lg:size-[3.6rem] lg:border-[0.0625rem]"
                >
                  <Icon name={link.icon} className="size-4 lg:size-[1.4rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {data.linkGroups.map((group) => (
          <nav key={group.id} aria-label={group.title} className="md:shrink-0">
            <h2 className={heading}>{group.title}</h2>
            <ul className="mt-3 flex flex-col gap-2 lg:mt-[1.4rem] lg:gap-[0.8rem]">
              {group.linkIds.flatMap((id) => links.filter((link) => link.id === id)).map((link) => (
                <li key={link.id}>
                  <a href={link.url} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 md:min-w-0">
          <h2 className={heading}>{data.contactTitle}</h2>
          <ul className="mt-3 flex flex-col gap-3 lg:mt-[1.4rem] lg:gap-[1.1rem]">
            {contactItems.map((item) => {
              // the contact band shows these on two lines; here they run on one, so from 1024px the column ends with the header's button
              const value = item.lines.join("\n").replace(/,?\n/g, ", ");
              const content = (
                <>
                  <Icon name={item.icon} className="mt-0.5 size-5 shrink-0 text-[var(--color-brass-light)] lg:mt-[0.2rem] lg:size-[1.6rem]" strokeWidth={1.8} />
                  <span className="lg:whitespace-nowrap">{value}</span>
                </>
              );
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} aria-label={`${item.title}: ${value}`} className={`flex items-start gap-3 lg:gap-[1rem] ${linkClass}`}>
                      {content}
                    </a>
                  ) : (
                    <p className="flex items-start gap-3 font-sans text-[0.95rem] text-[var(--color-white-70)] lg:gap-[1rem] lg:text-[1.35rem]">{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mx-4 border-t border-[var(--color-white-12)] py-5 sm:mx-6 md:mx-8 lg:mx-[8rem] lg:border-t-[0.0625rem] lg:py-[1.8rem]">
        <p className="text-center font-sans text-[0.85rem] text-[var(--color-white-70)] lg:text-[1.25rem]">
          {copyrightStart}
          <a href={data.poweredBy.url} {...external(data.poweredBy.url)} className="text-[var(--color-white)] underline-offset-4 transition-colors hover:text-[var(--color-brass-light)] hover:underline">
            {data.poweredBy.label}
          </a>
          {copyrightEnd}
        </p>
      </div>
    </footer>
  );
};
