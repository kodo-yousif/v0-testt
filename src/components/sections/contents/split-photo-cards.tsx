import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';
import SplitPhotoCard from './components/split-photo-card';

export type SplitPhotoCardItem = {
  image: string;
  imageAlt: string;
  /** Letter-spaced eyebrow led by a short red dash. */
  tagline: string;
  /** May carry `<br />` where the design breaks the line by hand. */
  title: string;
  description: string;
  /** Two label pills on the card's bottom edge. */
  tags: string[];
  /** Red rule and red pills instead of grey — the design's lead card. */
  highlighted: boolean;
};

export type SplitPhotoCardsProps = SectionBaseProps & {
  title: string;
  items: SplitPhotoCardItem[];
};

/**
 * Grid of cards split between a full-height photo and a copy column, mirrored
 * every other card so the photos land on the outer edges of each row and the
 * red belts meet over the middle seam. Two columns from md up, stacked below —
 * the cards stay split at every width, as the mobile design does.
 */
export default function SplitPhotoCards({
  id,
  title,
  items,
}: SplitPhotoCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      {/* Flush, no gaps: adjacent cards share their edges and the two belts in
          a row read as one rule broken by the seam. Because they touch, each
          card's 1px frame is collapsed against its neighbour's — the stacked
          cards drop their top border, and on two columns the right-hand card
          drops its left border while the first row keeps its top one.

          Two columns only from 1400px: the copy column carries the design's type
          at its full size from md, and half a container narrower than that
          cannot hold it — below 1230px the pills and title spilled over the seam
          into the neighbouring card, and up to ~1400 the pill pair had no room
          left for its side padding. Between md and 1400 the cards stack
          full-width, which gives that same type more room than the design's own
          frame does. */}
      <div className="mt-1 grid *:border-[#656565] min-[1400px]:grid-cols-2 md:mt-3 [&>*:not(:first-child)]:border-t-0 min-[1400px]:[&>*:nth-child(-n+2)]:border-t min-[1400px]:[&>*:nth-child(even)]:border-l-0">
        {items.map((item, index) => (
          <SplitPhotoCard
            key={index}
            data={item}
            imageSide={index % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </div>
    </section>
  );
}
