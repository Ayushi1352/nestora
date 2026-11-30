/** Shared shape of the buttons: height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize =
  "h-12 gap-2.5 rounded-full px-6 text-[0.95rem] lg:h-[4.4rem] lg:gap-[0.9rem] lg:px-[2.4rem] lg:text-[1.45rem]";

/**
 * Brass button ("Explore Properties", the header's "Contact Us", the form button): on hover it turns forest green (a fading layer,
 * so the colour changes smoothly)
 */
export const buttonClass =
  "group relative isolate inline-flex items-center justify-center overflow-hidden whitespace-nowrap bg-[var(--color-brass)] font-sans font-bold text-[var(--color-white)] shadow-[0_0.8rem_1.6rem_-1rem_var(--color-shadow-brass)] transition-transform duration-300 before:absolute before:inset-0 before:-z-10 before:bg-[var(--color-forest)] before:opacity-0 before:transition-opacity before:duration-300 hover:-translate-y-0.5 hover:before:opacity-100 disabled:cursor-wait disabled:opacity-80";

/** Outlined button on a dark background ("Talk to an Expert"): fills white on hover */
export const ghostButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-white-70)] font-sans font-bold text-[var(--color-white)] backdrop-blur-sm transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-white)] hover:text-[var(--color-forest)] lg:border-[0.125rem]";


/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1";
