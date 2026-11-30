import Image from "next/image";
import type { GalleryData, GalleryItem } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";

/** "Poolside Living" on a dark fade at the bottom of the photo; on hover the photo zooms in a little and the caption rises */
const Photo = ({ item, sizes }: { item: GalleryItem; sizes: string }) => (
  <figure className="group relative size-full overflow-hidden rounded-2xl lg:rounded-[1.4rem]">
    <Image
      src={item.image}
      alt={item.imageAlt}
      fill
      quality={85}
      sizes={sizes}
      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,var(--color-photo-fade),transparent)] px-3 pb-2.5 pt-10 transition-[padding] duration-500 group-hover:pb-4 sm:px-5 sm:pb-3.5 sm:pt-12 sm:group-hover:pb-5 lg:px-[2rem] lg:pb-[1.8rem] lg:pt-[6rem] lg:group-hover:pb-[2.4rem]">
      <span className="block font-display text-[0.92rem] font-semibold leading-tight text-[var(--color-white)] sm:text-[1.15rem] lg:text-[1.9rem]">{item.title}</span>
      {/* the place is left out on phones, where the photos are narrow */}
      <span className="mt-0.5 block font-sans text-[0.85rem] text-[var(--color-brass-light)] max-sm:hidden lg:mt-[0.3rem] lg:text-[1.25rem]">{item.caption}</span>
    </figcaption>
  </figure>
);

/** From 1024px up two rows: the first holds half the photos (rounded down), the second the rest (7 photos → 3 and 4) */
const desktopRows = (count: number) => (count <= 4 ? [count] : [Math.floor(count / 2), count - Math.floor(count / 2)]);

/** Tablets: rows of two, the last row taking three when the number is odd (7 photos → 2, 2 and 3) */
const tabletRows = (count: number) => {
  const rows = Array.from({ length: Math.floor(count / 2) }, () => 2);
  if (count % 2 === 1) {
    if (rows.length) rows[rows.length - 1] = 3;
    else rows.push(1);
  }
  return rows;
};

/** splits the photos into rows of the given lengths (any photos left over form one last row) */
const toRows = (items: GalleryItem[], lengths: number[]) => {
  const rows: GalleryItem[][] = [];
  let start = 0;
  for (const length of lengths) {
    if (start >= items.length) break;
    rows.push(items.slice(start, start + length));
    start += length;
  }
  if (start < items.length) rows.push(items.slice(start));
  return rows;
};

/**
 * Centred heading, then the photos, each in a box of its own shape, so no photo is ever cut.
 * From 768px up: justified rows (three and four photos per row from 1024px up, two, two and three on tablets). Every
 * photo grows in width in proportion to its width / height (flex-grow) and keeps its shape (aspect-ratio), so all photos
 * in a row come out the same height and the row fills the width exactly.
 * Phones: two columns of photos at their own shapes (CSS columns), so no photo gets too narrow for its caption.
 */
/** The photos in justified rows of the given lengths */
const JustifiedRows = ({ items, lengths, className }: { items: GalleryItem[]; lengths: number[]; className: string }) => (
  <div className={`flex-col ${className}`}>
    {toRows(items, lengths).map((row) => {
      const rowRatio = row.reduce((sum, item) => sum + item.width / item.height, 0);
      return (
        <ul key={row[0].id} className="flex gap-4 lg:gap-[2rem]">
          {row.map((item, index) => {
            const ratio = item.width / item.height;
            return (
              <li key={item.id} data-reveal data-reveal-delay={index * 70} className="min-w-0" style={{ flex: `${ratio} 1 0%`, aspectRatio: `${item.width} / ${item.height}` }}>
                <Photo item={item} sizes={`${Math.ceil((ratio / rowRatio) * 92)}vw`} />
              </li>
            );
          })}
        </ul>
      );
    })}
  </div>
);

export const GallerySection = ({ data }: { data?: GalleryData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <SectionTitle data={data} className={sidePadding} />

      {/* phones */}
      <ul className={`mt-10 columns-2 gap-3 sm:mt-12 sm:gap-4 md:hidden ${sidePadding}`}>
        {data.items.map((item) => (
          <li key={item.id} data-reveal className="mb-3 break-inside-avoid sm:mb-4" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
            <Photo item={item} sizes="46vw" />
          </li>
        ))}
      </ul>

      {/* tablets */}
      <JustifiedRows items={data.items} lengths={tabletRows(data.items.length)} className={`mt-12 hidden gap-4 md:flex lg:hidden ${sidePadding}`} />
      {/* from 1024px up */}
      <JustifiedRows items={data.items} lengths={desktopRows(data.items.length)} className={`mt-[4.5rem] hidden gap-[2rem] lg:flex ${sidePadding}`} />
    </section>
  );
};
