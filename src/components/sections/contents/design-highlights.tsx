import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import DesignHighlightCards, {
  DesignHighlightCard,
} from './components/design-highlight-cards';
import DesignSlideViewer, {
  DesignSlide,
} from './components/design-slide-viewer';
import { SectionBaseProps } from '@/types/section';

type DesignHero = {
  image: string;
  imageAlt: string;
  /** Caption laid over the bottom-left of the wide hero photo. */
  title: string;
};

export type DesignHighlightsProps = SectionBaseProps & {
  title: string;
  hero: DesignHero;
  cards: DesignHighlightCard[];
  description: string;
  /** Each slide carries its photo *and* the panel copy shown beside it. */
  slides: DesignSlide[];
  prevLabel: string;
  nextLabel: string;
};

/**
 * Exterior/interior showcase: a letterbox hero photo, four captioned feature
 * cards that dim each other on hover, an intro paragraph, and a photo slider
 * whose arrows advance the photo and its highlights panel together. Every red
 * belt sits above its block at half width, as drawn.
 */
export default function DesignHighlights({
  id,
  title,
  hero,
  cards,
  description,
  slides,
  prevLabel,
  nextLabel,
}: DesignHighlightsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <div>
        <div className="ml-auto h-1 w-1/2 bg-primary md:h-1.5" />

        <div className="relative">
          <CustomImage
            src={hero.image}
            alt={hero.imageAlt}
            sizes="100vw"
            className="aspect-9/4 w-full md:aspect-38/11"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/55 via-black/15 to-transparent" />

          <h3
            className="absolute bottom-3 left-4 text-[20px] leading-[120%] font-light text-white md:bottom-11.5 md:left-18.75 md:text-[39.79px]"
            dangerouslySetInnerHTML={{ __html: hero.title }}
          />
        </div>
      </div>

      <DesignHighlightCards items={cards} className="mt-2.5 md:mt-11" />

      <div
        className="paragraph mt-8 md:mt-14"
        dangerouslySetInnerHTML={{ __html: description }}
      />

      <DesignSlideViewer
        slides={slides}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        className="mt-14 md:mt-20"
      />
    </section>
  );
}
