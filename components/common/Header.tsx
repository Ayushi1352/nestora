"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass } from "@/components/ui/buttonStyles";
import { sectionId, useActiveSection } from "@/components/ui/useActiveSection";

/**
 * Over the top of the hero the bar is transparent with white links and the light logo; once the page scrolls (or the
 * phone menu opens) it turns white with forest-green links, gets compact and casts a soft shadow. The current section's
 * link carries a brass dot under it; on the contact section (which has the "Contact Us" button instead of a link) no
 * link is marked and the button gets a soft ring. Phones and tablets get a menu button that opens the links in a card.
 */
export const Header = ({ data, company }: { data?: HeaderData; company: CompanyData }) => {
  // the button's section is watched too, so reaching it clears the last link's mark (FAQ) instead of keeping it
  const active = useActiveSection(data ? [...data.navLinks.map((link) => link.url), data.button.url] : []);
  const buttonCurrent = data ? sectionId(data.button.url) === active : false;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  /** The logo scrolls back to the top and drops any "#section" from the address bar, without reloading the page */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.scrollTo({ top: 0 });
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 mx-auto max-w-[120rem] transition-[background-color,box-shadow] duration-300 ${
        solid ? "bg-[var(--color-white)] shadow-[0_0.6rem_2rem_-1.2rem_var(--color-shadow-strong)]" : "bg-transparent"
      }`}
    >
      <div
        className={`flex items-center gap-4 px-4 transition-[height] duration-300 sm:px-6 md:px-8 lg:px-[8rem] ${solid ? "h-[4.5rem] lg:h-[6.25rem]" : "h-[4.5rem] sm:h-[5.25rem] lg:h-[7.5rem]"}`}
      >
        <Link href={data.logoUrl} onClick={goHome} aria-label={data.homeLabel} className="shrink-0 transition-opacity duration-300 hover:opacity-85">
          <Logo company={company} tone={solid ? "dark" : "light"} className="text-[1.05rem] lg:text-[1.75rem]" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="mx-auto hidden items-center gap-[2.8rem] lg:flex">
          {data.navLinks.map((link) => {
            const current = sectionId(link.url) === active;
            return (
              <a
                key={link.id}
                href={link.url}
                aria-current={current ? "location" : undefined}
                className={`relative whitespace-nowrap font-sans text-[1.35rem] font-semibold leading-none transition-colors after:absolute after:left-1/2 after:top-[calc(100%+0.7rem)] after:size-[0.45rem] after:-translate-x-1/2 after:rounded-full after:bg-[var(--color-brass)] after:transition-transform after:duration-300 hover:text-[var(--color-brass)] ${
                  current ? "after:scale-100" : "after:scale-0"
                } ${solid ? (current ? "text-[var(--color-forest-ink)]" : "text-[var(--color-text)]") : current ? "text-[var(--color-white)]" : "text-[var(--color-white-85)]"}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <a
            href={data.button.url}
            aria-current={buttonCurrent ? "location" : undefined}
            className={`${buttonClass} h-11 gap-2 rounded-full px-5 text-[0.9rem] max-sm:hidden lg:h-[3.9rem] lg:gap-[0.8rem] lg:px-[2.1rem] lg:text-[1.3rem] ${
              buttonCurrent ? "ring-2 ring-[var(--color-brass-light)] ring-offset-2 lg:ring-[0.15rem] lg:ring-offset-[0.2rem]" : ""
            }`}
          >
            {data.button.text}
            <Icon name="TbArrowUpRight" className={`${buttonArrow} size-4 lg:size-[1.5rem]`} strokeWidth={2.2} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? data.closeMenuLabel : data.openMenuLabel}
            className={`grid size-11 place-items-center rounded-full border transition-colors lg:hidden ${
              solid
                ? "border-[var(--color-border-strong)] text-[var(--color-forest)] hover:border-[var(--color-brass)] hover:text-[var(--color-brass)]"
                : "border-[var(--color-white-70)] text-[var(--color-white)] hover:bg-[var(--color-white-12)]"
            }`}
          >
            <Icon name={open ? "TbX" : "TbMenu2"} className="size-6" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* the page behind the open menu is dimmed, a tap on it closes the menu */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 top-[4.5rem] -z-10 bg-[var(--color-overlay)] transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      {/* phones and tablets: a card under the bar, only as tall as its links */}
      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`absolute inset-x-4 top-full mt-2 grid max-h-[calc(100dvh-5.5rem)] overflow-hidden rounded-3xl bg-[var(--color-white)] shadow-[0_1.25rem_3.125rem_-1.25rem_var(--color-shadow-strong)] transition-[grid-template-rows,opacity] duration-500 sm:inset-x-6 md:left-auto md:right-8 md:w-[22rem] lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-y-auto">
          <ul className="flex flex-col px-5 py-4 sm:px-6">
            {data.navLinks.map((link) => {
              const current = sectionId(link.url) === active;
              return (
                <li key={link.id}>
                  <a
                    href={link.url}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "location" : undefined}
                    className={`group flex items-center justify-between border-b border-[var(--color-border)] py-3.5 font-sans text-[1.02rem] font-semibold transition-colors hover:text-[var(--color-brass-deep)] ${
                      current ? "text-[var(--color-brass-deep)]" : "text-[var(--color-forest-ink)]"
                    }`}
                  >
                    {link.label}
                    <Icon name="TbChevronRight" className="size-4 text-[var(--color-brass)] transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
                  </a>
                </li>
              );
            })}
            <li className="pt-5 sm:hidden">
              <a href={data.button.url} onClick={() => setOpen(false)} className={`${buttonClass} h-12 w-full gap-2 rounded-full text-base`}>
                {data.button.text}
                <Icon name="TbArrowUpRight" className={`${buttonArrow} size-5`} strokeWidth={2.2} />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
