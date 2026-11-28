import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type LogoProps = {
  company: CompanyData;
  /** "light" on the dark hero and footer, "dark" on white */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The Nestora logo: the house mark (templates.json → company.logoMark, a white version for dark backgrounds) beside the
 * word NESTORA and the small spaced word REALTY. The words are live text in the title font, and the whole logo is sized
 * in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, tone = "dark", className = "" }: LogoProps) => (
  <span className={`inline-flex items-center gap-[0.55em] leading-none ${className}`}>
    <Image
      src={tone === "light" ? company.logoMarkLight : company.logoMark}
      alt=""
      width={company.logoMarkWidth}
      height={company.logoMarkHeight}
      unoptimized
      className="size-[2.3em] shrink-0"
    />
    <span className="flex flex-col">
      <span className={`font-display text-[1.25em] font-bold uppercase tracking-[0.08em] ${tone === "light" ? "text-[var(--color-white)]" : "text-[var(--color-forest)]"}`}>
        {company.logoText}
      </span>
      <span className="mt-[0.3em] font-sans text-[0.5em] font-semibold uppercase tracking-[0.62em] text-[var(--color-brass)]">{company.logoSubtext}</span>
    </span>
  </span>
);
