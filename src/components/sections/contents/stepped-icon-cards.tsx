import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';
import SteppedIconCard from './components/stepped-icon-card';
import SteppedIconCardsCarousel from './components/stepped-icon-cards-carousel';

export type SteppedIconCardItem = {
  /** Oversized pale watermark inside the card — decorative, so it takes no alt. */
  icon: string;
  title: string;
  description: string;
};

export type SteppedIconCardsProps = SectionBaseProps & {
  title: string;
  items: SteppedIconCardItem[];
  /** Titled paragraph that closes the section, tucked under the cards. */
  article: {
    title: string;
    description: string;
  };
};

/**
 * Every card starts at the same top edge — the cascade comes purely from the
 * bottom, each card standing 10% taller than the one to its left.
 *
 * The ladder compounds off a single `--card-h` (set on the grid, so it is the
 * one number to retune), and each step is a *floor*, not a height: a card whose
 * copy outgrows its step simply gets taller. That is deliberate over the two
 * content-relative alternatives, both of which were tried and measured:
 * a percentage-of-the-row ladder gives exact ratios at any content length but
 * leaves the row sized to the content, so the taller cards overflowed 79px into
 * the article below; an `aspect-ratio` ladder reserves the row but does not
 * yield, so tripling one description spilled 128px of copy outside the white
 * box. Only definite lengths feed grid row sizing, so only they can both
 * reserve the space and grow with the content.
 *
 * The descending z-index is what makes it read as a cascade rather than a
 * strip: DOM order would otherwise let each card paint over the shadow of the
 * one to its left, and the shadow falling *onto* the next card is the whole
 * effect. Four steps is what the layout was designed for; a fifth card restarts
 * the cascade rather than running off the row.
 */
/**
 * The card's default icon placement is tuned to the *base* height, where the
 * title and the sentence leave the least room. Every step past the first is
 * taller, so it can carry the icon lower and larger without touching the copy.
 */
const ROOMY_ICON = 'xl:top-[42%] xl:h-27 xl:w-32';

const STEPS = [
  { card: 'z-40 md:min-h-(--card-h)', icon: '' },
  {
    card: 'z-30 md:min-h-(--card-h) xl:min-h-[calc(var(--card-h)*1.1)]',
    icon: ROOMY_ICON,
  },
  {
    card: 'z-20 md:min-h-(--card-h) xl:min-h-[calc(var(--card-h)*1.21)]',
    icon: ROOMY_ICON,
  },
  {
    card: 'z-10 md:min-h-(--card-h) xl:min-h-[calc(var(--card-h)*1.331)]',
    icon: ROOMY_ICON,
  },
];

/**
 * Cascading row of white cards (title, watermark icon, one sentence) closed by a
 * titled paragraph. Below md the row becomes a one-card-per-snap carousel with
 * dots and the cards lose the cascade.
 */
export default function SteppedIconCards({
  id,
  title,
  items,
  article,
}: SteppedIconCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <div className="md:hidden">
        <SteppedIconCardsCarousel
          id={id || 'stepped-icon-cards'}
          items={items}
        />
      </div>

      {/* Cards sit flush against each other — the half-width red belts then read
          as one dashed rule across the row. Two columns until xl keeps each card
          near the 380px it was designed at, and the cascade only makes sense
          once all of them share a row. */}
      <div className="hidden md:mt-5 md:grid md:grid-cols-2 md:items-start md:gap-y-6 md:[--card-h:254px] xl:grid-cols-4 xl:gap-y-0">
        {items.map((item, index) => (
          <SteppedIconCard
            key={index}
            data={item}
            className={STEPS[index % STEPS.length].card}
            iconClassName={STEPS[index % STEPS.length].icon}
          />
        ))}
      </div>

      {/* Deliberately tight: the cascade already leaves a wide gap on the left,
          and the design tucks this block right under the lowest card. */}
      <div className="mt-7 md:mt-2">
        <h3
          className="text-[24px] leading-[130%] font-light text-[#1e1e1e] uppercase md:text-[39px]"
          dangerouslySetInnerHTML={{ __html: article.title }}
        />

        <div
          className="paragraph mt-2 text-[#1e1e1e] md:mt-6"
          dangerouslySetInnerHTML={{ __html: article.description }}
        />
      </div>
    </section>
  );
}
