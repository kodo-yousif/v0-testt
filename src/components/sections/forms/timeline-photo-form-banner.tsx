import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaIcon from '@/components/icons/toyota-icon';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';
import TestDriveFormEmbed from './components/test-drive-form-embed';
import TimelineHighlightCard from './components/timeline-highlight-card';
import TimelineStepTag from './components/timeline-step-tag';

export type TimelinePhotoStep = {
  /** Two-digit step number as the design prints it, e.g. "01". */
  number: string;
  title: string;
  /** One short line under the label. */
  description: string;
  /** Toyota red instead of the dark tag — the design's middle step. */
  highlighted: boolean;
};

export type TimelinePhotoHighlight = {
  /** Path to the card's icon — decorative, rendered with an empty alt. */
  icon: string;
  title: string;
  description: string;
  /** Toyota red with a drop shadow instead of the dark gradient. */
  highlighted: boolean;
};

export type TimelinePhotoFormBannerProps = SectionBaseProps & {
  title: string;
  /** Sub-heading under the section title, above the two columns. */
  heading: string;
  description: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  /** Numbered tags laid over the top of the photo. */
  steps: TimelinePhotoStep[];
  /** Benefit cards in the flush row under the photo. */
  cards: TimelinePhotoHighlight[];
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  /** ADP structure JSON for the embedded form, e.g. `/forms/tajikistan/test-drive.json`. */
  formStructureUrl: string;
};

/**
 * Programme banner: a photo carrying a numbered step timeline across its top
 * edge, a flush row of alternating benefit cards along its bottom, and the
 * embedded request form beside it.
 *
 * Below `xl` the whole thing unstacks: the steps zig-zag down the photo instead
 * of running across it, the cards separate into a spaced column, and the form
 * panel goes full-bleed as the design draws it. The split needs `xl` rather
 * than `lg` — at 1024px the 31.4% form column is too narrow for the ADP fields
 * and the four flush cards lose their second description line.
 */
export default function TimelinePhotoFormBanner({
  id,
  title,
  heading,
  description,
  image,
  mobileImage,
  imageAlt,
  steps,
  cards,
  formTitle,
  formSubtitle,
  formButtonText,
  formStructureUrl,
}: TimelinePhotoFormBannerProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <h3
        className="text-[20px] leading-[130%] text-[#1e1e1e] uppercase xl:text-[31px]"
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      <div
        className="mt-1.5 text-[13px] leading-[145%] font-light text-[#333333] xl:mt-2 xl:text-[15px]"
        dangerouslySetInnerHTML={{ __html: description }}
      />

      {/* `items-stretch` (the flex default) plus `grow` on the photo below is
          what keeps the two columns the same height on desktop: whichever side
          is taller sets the row height, and the shorter one absorbs the slack —
          the photo by cropping further, the form panel via `h-full`. */}
      <div className="mt-6 flex flex-col gap-8 xl:mt-7 xl:flex-row xl:gap-4">
        <div className="relative xl:flex xl:basis-[67.5%] xl:flex-col">
          {/* Both crops are the design's own: a wide band on desktop, a much
              taller frame on mobile, where the three tags zig-zag down the top
              half and the car sits under them. */}
          {/* `grow` lets the frame stretch past its ratio when the form column
              is the taller of the two; the image is `object-cover`, so the
              extra height just crops the band less. */}
          <div className="relative aspect-6/5 w-full xl:aspect-770/366 xl:grow">
            {/* Scrim over the top of the frame, where the tags and their dashed
                connectors sit in white against a bright sky. */}
            <div className="absolute top-0 left-0 z-1 h-[80%] w-full bg-linear-to-b from-black/50 to-transparent md:h-[60%]" />
            <CustomImage
              src={image}
              alt={imageAlt}
              mobileSrc={mobileImage}
              className="absolute inset-0 size-full"
            />

            <ol className="relative z-10 flex list-none flex-col gap-2 px-[4%] pt-[3%] xl:flex-row xl:items-stretch xl:gap-10.25 xl:p-5">
              {/* Dashed rail behind the row: the opaque tags mask it, so it only
                  shows in the gaps between them. Desktop-only — mobile draws its
                  own elbow between each pair of tags instead. */}
              <span
                aria-hidden
                className="absolute inset-x-5 top-1/2 hidden -translate-y-1/2 border-t border-dashed border-white/70 xl:block"
              />

              {steps.map((step, index) => {
                const onTheLeft = index % 2 === 0;

                return (
                  <li
                    key={index}
                    className={cn(
                      // 67% of the padded row, which is the design's 62% of the
                      // photo — enough that the one-line note never wraps.
                      'relative w-[67%] xl:w-auto xl:flex-1 xl:self-auto',
                      onTheLeft ? 'self-start' : 'self-end'
                    )}
                  >
                    {/* Mobile elbow to the next tag: out from this tag's outer
                        edge at its mid-height, then down to the next tag's top
                        edge (half this tag's height plus the row gap). Mirrored
                        for the tags sitting on the right. */}
                    {index < steps.length - 1 && (
                      <span aria-hidden className="xl:hidden">
                        <span
                          className={cn(
                            'absolute top-1/2 w-[27%] border-t border-dashed border-white/70',
                            onTheLeft ? 'left-full' : 'right-full'
                          )}
                        />
                        <span
                          className={cn(
                            'absolute top-1/2 h-[calc(50%+8px)] border-l border-dashed border-white/70',
                            onTheLeft ? 'left-[127%]' : 'right-[127%]'
                          )}
                        />
                      </span>
                    )}

                    <TimelineStepTag data={step} />
                  </li>
                );
              })}
            </ol>
          </div>
          {/* Laid over the photo's bottom edge on desktop; a spaced column
              below the photo on mobile, which is why the overlay positioning is
              scoped to `xl` — unscoped it lifts the cards out of flow at every
              width and drops them on top of the photo and the step tags. */}
          <div className="mt-6 flex w-full flex-col gap-3 xl:absolute xl:bottom-0 xl:left-0 xl:z-10 xl:mt-0 xl:grid xl:shrink-0 xl:grid-cols-4 xl:gap-2 2xl:gap-4">
            {cards.map((card, index) => (
              <TimelineHighlightCard key={index} data={card} />
            ))}
          </div>
        </div>

        {/* Request form. Full-bleed below `xl` — the negative margin cancels the
            section's `standard-padding`. `h-full` on the panel is what matches
            it to the photo column when that column is the taller one. */}
        <div className="xl:basis-[31.4%]">
          <div className="-mx-6 h-full border-y border-[#F1F1F1] bg-white px-6 py-8 xl:mx-0 xl:border xl:px-8 xl:pt-10 xl:pb-9 xl:shadow-[0_11.1px_22.21px_rgba(13,16,45,0.10),0_23.13px_46.27px_rgba(13,16,45,0.10)]">
            <div className="text-center">
              <ToyotaIcon className="mx-auto h-9 w-auto text-[#1C244B] xl:h-10" />
              <h3
                className="mt-3 text-[24px] leading-tight text-[#1C244B] uppercase xl:text-[30px]"
                dangerouslySetInnerHTML={{ __html: formTitle }}
              />
              <div
                className="mt-1 text-[16px] font-light text-[#172640]"
                dangerouslySetInnerHTML={{ __html: formSubtitle }}
              />
            </div>

            <div className="mt-6">
              <TestDriveFormEmbed
                buttonText={formButtonText}
                structureUrl={formStructureUrl}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
