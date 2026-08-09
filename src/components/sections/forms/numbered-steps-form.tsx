import { Montserrat } from 'next/font/google';
import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaIcon from '@/components/icons/toyota-icon';
import { LG_BREAKPOINT } from '@/lib/configs';
import { SectionBaseProps } from '@/types/section';
import TestDriveFormEmbed from './components/test-drive-form-embed';

// The design's ordinals are hairline geometric numerals — no Toyota Type weight
// goes thin enough, so they use Montserrat Thin like the sibling numbered
// section on the same page does.
const montserrat = Montserrat({ subsets: ['latin'], weight: ['100'] });

type NumberedStep = {
  title: string;
  description: string;
};

export type NumberedStepsFormProps = SectionBaseProps & {
  /** Section heading — rich HTML, e.g. one word in `<span class='text-primary'>`. */
  title: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  /** How-it-works steps beside the form; the ordinals are generated. */
  steps: NumberedStep[];
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  /** ADP structure JSON for the embedded form, e.g. `/forms/tajikistan/test-drive.json`. */
  formStructureUrl: string;
};

/**
 * Section heading over a two-column block: a photo capped by a red accent bar
 * with an ordered list of oversized-ordinal steps beneath it, beside a white
 * card holding the Toyota mark and the embedded form. Below `lg` the columns
 * stack and the form card bleeds to the viewport edges.
 */
export default function NumberedStepsForm({
  id,
  title,
  image,
  mobileImage,
  imageAlt,
  steps,
  formTitle,
  formSubtitle,
  formButtonText,
  formStructureUrl,
}: NumberedStepsFormProps) {
  return (
    <section id={id} className="standard-padding container mx-auto">
      <SectionHeading noPadding title={title} />

      <div className="lg:flex lg:items-start lg:gap-10 xl:gap-[85px]">
        <div className="lg:min-w-0 lg:flex-1">
          <CustomImage
            src={image}
            alt={imageAlt}
            mobileSrc={mobileImage}
            breakPoint={LG_BREAKPOINT}
            className="aspect-2310/867"
          />
          {/* Red cap along the photo's bottom edge. */}
          <span
            aria-hidden="true"
            className="block h-[8.63px] bg-primary lg:h-[17px]"
          />

          <ol className="ms-0 mt-6 list-none lg:mt-8">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex items-center gap-3 border-b border-[#D9D9D9] py-3 last:border-b-0 lg:gap-6 lg:py-5"
              >
                {/* Sized in `em` so one width tracks the ordinal at every
                    breakpoint and the copy aligns on the widest one. The
                    leading is deliberately tighter than the glyphs so the
                    oversized numeral doesn't drive the row height — the
                    design's rows are set by the copy. The ordinal is
                    decorative; the <ol> carries the order. */}
                <span
                  aria-hidden="true"
                  className={`${montserrat.className} w-[1.2em] shrink-0 text-[57.19px] leading-[75%] font-thin text-primary md:text-[65px] lg:text-[73.34px]`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <h3
                    className="text-[13px] leading-tight font-semibold tracking-[0.02em] text-[#1e1e1e] uppercase md:text-[18px] lg:text-[22px]"
                    dangerouslySetInnerHTML={{ __html: step.title }}
                  />
                  <div
                    className="mt-1.5 text-[10px] leading-[145%] font-light text-[#727272] md:text-[13px] lg:text-[16px]"
                    dangerouslySetInnerHTML={{ __html: step.description }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Booking form. Bleeds past the section padding below `lg`, where the
            design runs the card edge to edge. */}
        <div className="-mx-6 mt-9 border border-[#F1F1F1] bg-white px-6 py-9 shadow-[0_11.1px_22.21px_rgba(13,16,45,0.10),0_23.13px_46.27px_rgba(13,16,45,0.10)] lg:mx-0 lg:mt-0 lg:w-[43.4%] lg:shrink-0 lg:px-12 lg:pt-14 lg:pb-12">
          <div className="text-center">
            <ToyotaIcon className="mx-auto h-8 w-auto text-[#1C244B] lg:h-9" />
            <h3
              className="toyota-book mt-5 text-[24px] text-[#1C244B] uppercase lg:mt-6 lg:text-[30px]"
              dangerouslySetInnerHTML={{ __html: formTitle }}
            />
            <div
              className="mt-2 text-[16px] font-light text-[#172640]"
              dangerouslySetInnerHTML={{ __html: formSubtitle }}
            />
          </div>

          <div className="mt-8">
            <TestDriveFormEmbed
              buttonText={formButtonText}
              structureUrl={formStructureUrl}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
