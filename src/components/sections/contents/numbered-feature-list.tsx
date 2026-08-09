import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { Montserrat } from 'next/font/google';
import { LG_BREAKPOINT } from '@/lib/configs';
import { SectionBaseProps } from '@/types/section';

// The design's ordinals are hairline geometric numerals — no Toyota Type weight
// goes thin enough, so they use Montserrat Thin like the sibling numbered
// section does.
const montserrat = Montserrat({ subsets: ['latin'], weight: ['100'] });

type NumberedFeature = {
  title: string;
  description: string;
};

export type NumberedFeatureListProps = SectionBaseProps & {
  /** The section-opening heading, rendered by the shared SectionHeading. */
  label: string;
  /** Rich HTML — the design's two-line break comes from a `<br/>` in the content. */
  title: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  items: NumberedFeature[];
};

/**
 * Reproduces `.container`'s right inset (1520px cap, centered, never under
 * px-6) on a row that is deliberately outside the container so the photo can
 * bleed off the left edge of the viewport.
 */
const CONTAINER_RIGHT_INSET = 'lg:pe-[max(24px,calc((100vw-1520px)/2))]';

/**
 * Section heading over a half-viewport photo beside a title and an ordered list
 * of reasons, each led by an oversized hairline ordinal. The photo bleeds off
 * the left edge on desktop with the red accent on its inner edge; below lg it
 * becomes a contained wide crop with the accent as a bar across its top.
 */
export default function NumberedFeatureList({
  id,
  label,
  title,
  image,
  mobileImage,
  imageAlt,
  items,
}: NumberedFeatureListProps) {
  return (
    <section id={id}>
      <div className="standard-padding container mx-auto">
        <SectionHeading noPadding title={label} />
      </div>

      <div className="mt-7 lg:mt-16 lg:flex lg:items-center lg:gap-13.25">
        {/* Half the viewport wide and flush to its edge on desktop, so the row
            sits outside the container and the text column re-creates the
            container's right edge instead. */}
        <div className="relative px-6 lg:w-1/2 lg:shrink-0 lg:px-0">
          {/* Rides the photo's right edge at every breakpoint, flush against it
              — `right-6` cancels the mobile side padding. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-6 z-10 w-2 bg-primary lg:right-0 lg:w-4"
          />
          <CustomImage
            src={image}
            alt={imageAlt}
            mobileSrc={mobileImage}
            breakPoint={LG_BREAKPOINT}
            className="aspect-2910/1532 lg:aspect-2910/2358"
          />
        </div>

        <div
          className={`mt-9 px-6 lg:mt-0 lg:min-w-0 lg:flex-1 lg:ps-0 ${CONTAINER_RIGHT_INSET}`}
        >
          <h2
            dangerouslySetInnerHTML={{ __html: title }}
            className="text-[28px] leading-[115%] font-light text-[#1e1e1e] uppercase md:text-[44px] xl:text-[54.03px]"
          />

          <ol className="ms-0 mt-4 list-none lg:ms-0">
            {items.map((item, index) => (
              <li
                key={item.title}
                className="flex items-center gap-3 border-b border-[#D9D9D9] py-2 last:border-b-0 lg:gap-8 lg:py-6"
              >
                {/* Sized in `em` so one width tracks the ordinal at every
                    breakpoint and the copy still aligns on the widest one
                    ("04"). The leading is deliberately tighter than the glyphs
                    so the oversized numeral doesn't drive the row height — the
                    design's rows are set by the copy. The ordinal itself is
                    decorative; the <ol> carries the order. */}
                <span
                  aria-hidden="true"
                  className={`${montserrat.className} w-[1.2em] shrink-0 text-[57.19px] leading-[75%] font-thin text-primary md:text-[90px] xl:text-[111.75px]`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <h3
                    className="text-[13px] leading-tight font-normal tracking-[0.02em] text-black uppercase md:text-[20px] xl:text-[25.89px]"
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                  <div
                    className="mt-1.5 text-[10px] leading-[145%] font-light text-[#727272] md:text-[15px] xl:text-[18.06px]"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
