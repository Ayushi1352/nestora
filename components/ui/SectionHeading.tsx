import type { SplitTitle } from "@/types/templates.types";

/*
  Sizes from 1024px up are set on a 1920px canvas: 1 canvas pixel = 0.0625rem
  (the root font is 100vw / 120 there, at most 16px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled).
*/

/** Size of every section title on phones and tablets; from 1024px up the canvas size */
export const titleSize =
  "text-[length:min(2.2rem,calc((100vw-2rem)/10))] leading-[1.18] sm:text-[2.7rem] lg:text-[4.2rem] lg:leading-[4.8rem]";

/** Size of the text under a title */
export const introSize = "text-base leading-[1.65] sm:text-lg lg:text-[1.5rem] lg:leading-[2.4rem]";

type EyebrowProps = {
  label: string;
  /** "light" on the dark services band */
  tone?: "light" | "dark";
  className?: string;
};

/** Small brass label with a brass dot-and-line before it: "•— FEATURED LISTINGS" */
export const Eyebrow = ({ label, tone = "dark", className = "" }: EyebrowProps) => (
  <p
    className={`flex items-center gap-3 font-sans text-[0.78rem] font-bold uppercase leading-none tracking-[0.22em] sm:text-[0.85rem] lg:gap-[1.1rem] lg:text-[1.3rem] ${
      tone === "light" ? "text-[var(--color-brass-light)]" : "text-[var(--color-brass-deep)]"
    } ${className}`}
  >
    <span aria-hidden="true" className="flex shrink-0 items-center gap-1 lg:gap-[0.4rem]">
      <span className="size-1.5 rounded-full bg-current lg:size-[0.55rem]" />
      <span className="h-px w-7 bg-current lg:h-[0.125rem] lg:w-[3rem]" />
    </span>
    <span className="-mr-[0.22em]">{label}</span>
  </p>
);

/**
 * The title's words with the highlighted words in brass italic ("Handpicked Homes for Every Lifestyle"). On phones and
 * tablets the highlighted words always start a new line, so a title never breaks in the middle of them; from 1024px up
 * they follow on the same line unless `breakAccent` is set.
 */
export const TitleWords = ({ data, breakAccent = false }: { data: SplitTitle; breakAccent?: boolean }) => (
  <>
    {data.titleTop}{" "}
    <em className={`font-medium italic text-[var(--color-brass)] ${breakAccent ? "block" : "block lg:inline"}`}>{data.titleAccent}</em>
    {data.titleEnd ? ` ${data.titleEnd}` : null}
  </>
);

type SectionTitleProps = {
  data: SplitTitle & { label: string; description: string };
  align?: "center" | "left";
  tone?: "light" | "dark";
  /** the highlighted words on their own line from 1024px up too (for titles in a narrow column) */
  breakAccent?: boolean;
  className?: string;
};

/** A section's label, title and intro text, centred or on the left */
export const SectionTitle = ({ data, align = "center", tone = "dark", breakAccent = false, className = "" }: SectionTitleProps) => {
  const center = align === "center";
  return (
    <div data-reveal className={`${center ? "mx-auto max-w-[46rem] text-center lg:max-w-[86rem]" : ""} ${className}`}>
      <Eyebrow label={data.label} tone={tone} className={center ? "justify-center" : ""} />
      <h2
        className={`mt-4 font-display font-semibold ${titleSize} lg:mt-[1.4rem] ${tone === "light" ? "text-[var(--color-white)]" : "text-[var(--color-forest-ink)]"}`}
      >
        <TitleWords data={data} breakAccent={breakAccent} />
      </h2>
      <p
        className={`mt-4 font-sans ${introSize} lg:mt-[1.2rem] ${center ? "mx-auto max-w-[40rem] lg:max-w-[64rem]" : "max-w-[40rem] lg:max-w-[56rem]"} ${
          tone === "light" ? "text-[var(--color-white-70)]" : "text-[var(--color-text-soft)]"
        }`}
      >
        {data.description}
      </p>
    </div>
  );
};
