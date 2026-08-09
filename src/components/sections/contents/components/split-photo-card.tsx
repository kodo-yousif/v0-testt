import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import { cn } from '@/lib/utils';
import { SplitPhotoCardItem } from '../split-photo-cards';

/**
 * One card: a full-height photo down one edge and the copy column beside it —
 * eyebrow, title, accent rule, sentence, and two label pills pinned to the
 * bottom edge. `imageSide` mirrors the whole card so a row of them keeps the
 * photos on the outside; the ToyotaBox belt follows the copy column's outer
 * half, which is the side the photo isn't on.
 *
 * `highlighted` is the design's treatment for the lead card: the rule and the
 * pills turn red (and the rule runs wider on desktop) instead of grey — which
 * is also what every other card animates to while the pointer is over it.
 */
export default function SplitPhotoCard({
  data,
  imageSide,
}: {
  data: SplitPhotoCardItem;
  imageSide: 'left' | 'right';
}) {
  const imageOnLeft = imageSide === 'left';

  return (
    <ToyotaBox
      className={cn(
        // Desktop trades the box shadow for the design's 1px frame; mobile keeps
        // both. Adjacent frames are collapsed by the grid in the parent.
        'group flex min-h-[231px] border border-[#656565] pt-1.5 md:min-h-[443px] md:pt-3 md:shadow-none',
        // Pulled a pixel out of the box so the belt paints over the frame
        // instead of stopping inside it.
        '[&_.belt]:-top-px [&_.belt]:h-1.5 [&_.belt]:w-[34.2%] md:[&_.belt]:h-3 md:[&_.belt]:w-[36%]',
        // The belt sits over the copy column, so it flips with the photo.
        imageOnLeft
          ? 'flex-row [&_.belt]:-right-px'
          : 'flex-row-reverse [&_.belt]:right-auto [&_.belt]:-left-px'
      )}
    >
      {/* The negative margin cancels ToyotaBox's belt padding so the photo runs
          to the very top edge of the card, level with the belt itself. The
          photo is absolute inside this column on purpose: stretched to the
          card's height it needs no reserved ratio, and its own portrait ratio
          must not be what decides how tall the card is. */}
      <div className="relative -mt-1.5 w-[30.5%] shrink-0 md:-mt-3">
        <CustomImage
          src={data.image}
          alt={data.imageAlt}
          className="absolute inset-0"
        />
      </div>

      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col pt-[23px] pb-7 md:pt-[55px] md:pb-[47px]',
          // Tighter than the design's own mobile padding on purpose: its mobile
          // frame is ~468px wide, so at real phone widths this column has to
          // give the type its designed sizes back — that is what keeps the two
          // pills on one row and the title on two lines.
          //
          // From md the design's 55/69px become the same fractions of the card
          // (7.26% / 9.1% of 758px): percentage padding on a flex item resolves
          // against the card, so the gutters track the card instead of eating a
          // fixed 124px out of a column that is only ~420px wide at 1280.
          imageOnLeft
            ? 'pr-3.5 pl-3 md:pr-[9.1%] md:pl-[7.26%]'
            : 'pr-3 pl-3.5 md:pr-[7.26%] md:pl-[9.1%]'
        )}
      >
        <p className="flex items-center gap-[5px] text-[7px] leading-[120%] tracking-[0.5em] text-[#5a0000] uppercase md:text-[13.5px]">
          <span className="h-px w-[26px] shrink-0 rounded-full bg-[#BF0000] md:h-0.5 md:w-12" />
          <span
            className="ms-1 md:-translate-y-0.5"
            dangerouslySetInnerHTML={{ __html: data.tagline }}
          />
        </p>

        <h3
          className="tr mt-[17px] text-sm leading-[140%] font-light text-black uppercase md:mt-[33px] md:text-[27.8px]"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

        {/* Grey at rest and red at its full length under the pointer — the lead
            card simply starts where the others hover to. */}
        <span
          className={cn(
            'mt-[13px] h-px w-[123px] transition-[width,background-color] duration-300 md:mt-[22px] md:h-0.5',
            data.highlighted
              ? 'bg-primary md:w-58'
              : 'bg-[#cdcdcd] group-hover:bg-[#BF0000] md:w-[91px] md:group-hover:w-58'
          )}
        />

        {/* The design draws this paragraph short of the column on the cards
            whose photo is on the left, which is what sets their line breaks.
            The md cap only applies while the cards are stacked full-width,
            where an uncapped line would run past 600px. */}
        <div
          className={cn(
            'mt-4 text-[10px] leading-[140%] font-light text-[#333333] min-[1400px]:max-w-none md:mt-8 md:max-w-140 md:text-sm',
            imageOnLeft && 'min-[1400px]:max-w-90'
          )}
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        {/* Bottom-pinned in the design: the row 1 cards carry a shorter sentence
            than row 2 and their pills still line up across the grid. Two equal
            columns capped at the design's 176+20+176, rather than two rigid
            176px tracks — capped they still measure 176px at the design width
            but give the pair somewhere to go as the card narrows. */}
        <div className="mt-auto grid grid-cols-2 gap-1.5 pt-4 md:max-w-93 md:gap-5">
          {data.tags.map((tag, index) => (
            <span
              key={index}
              className={cn(
                // Real side padding rather than the incidental space that
                // justify-center used to leave: the label was free to grow into
                // the border (and past it under ~320px). min-h keeps the
                // design's 21/36 for a single line, and the label wraps instead
                // of touching the frame on the narrowest phones — both pills in
                // a row grow together, so the pair stays level.
                'flex min-h-[21px] items-center justify-center gap-1 border px-1.5 py-0.5 text-center text-[9px] text-[#333333] transition-colors duration-300 md:min-h-9 md:gap-3.5 md:px-2 md:text-[13.5px]',
                data.highlighted
                  ? 'border-primary'
                  : 'border-[#cccccc] group-hover:border-primary'
              )}
            >
              <span
                className={cn(
                  'size-1.5 shrink-0 rounded-full transition-colors duration-300 md:size-[10.29px]',
                  data.highlighted
                    ? 'bg-primary'
                    : 'bg-[#bdbdbd] group-hover:bg-primary'
                )}
              />
              <span
                className="-translate-y-0.5"
                dangerouslySetInnerHTML={{ __html: tag }}
              />
            </span>
          ))}
        </div>
      </div>
    </ToyotaBox>
  );
}
