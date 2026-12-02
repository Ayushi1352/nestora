import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type LogoProps = {
  company: CompanyData;
  /** "light" on the dark hero and footer, "dark" on white */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The Nestora logo image (templates.json → company.logo, and company.logoLight with white letters for dark backgrounds):
 * the house mark beside NESTORA and the small spaced word REALTY, on transparent. It is sized in em, so its size follows
 * the font size set by `className`.
 */
export const Logo = ({ company, tone = "dark", className = "" }: LogoProps) => (
  <Image
    src={tone === "light" ? company.logoLight : company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`inline h-[2.3em] align-baseline w-auto ${className}`}
  />
);
