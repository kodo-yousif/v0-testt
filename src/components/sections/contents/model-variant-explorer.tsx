'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type TransitionEvent,
} from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  FileDownIcon,
} from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { Link } from '@/i18n/navigation';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import SpecIcon from '@/components/sections/components/spec-icon';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';

type SpecRow = {
  icon: string;
  label: string;
  value: string;
};

type Trim = {
  name: string;
  image: string;
  imageAlt: string;
  features: string;
  price?: string;
  specs: SpecRow[];
  href?: string;
};

type FeatureCard = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** The whole card is a stretched link, so this has to be an `url` action. */
  cta: CtaData;
};

export type ModelVariantExplorerProps = SectionBaseProps & {
  title: string;
  description: string;
  modelName: string;
  /** Model logotype line under the CTA row, rendered as text. */
  wordmark: string;
  specsTitle: string;
  /** Contains `{trim}`, replaced with the active trim's name. */
  featuresTitleTemplate: string;
  priceLabel: string;
  showMoreLabel: string;
  showLessLabel: string;
  emptyValue: string;
  /** Spec rows visible before "show more" is pressed. */
  collapsedSpecsCount: number;
  prevLabel: string;
  nextLabel: string;
  cta: CtaData;
  brochureCta: CtaData;
  trims: Trim[];
  activeTrim?: number;
  /** Up to four: the first two sit under the specs card, the rest stack in
   *  the right column beside it. */
  cards?: FeatureCard[];
};

/**
 * Model explorer: a variant slider (arrows, dots and thumbnails), a trim card
 * with per-trim copy and price, an expandable technical-spec table, and four
 * linked feature cards. Slider, dots, thumbnails and trim tabs all drive the
 * same index, so any of them switches the whole section to another variant.
 */
export default function ModelVariantExplorer({
  id,
  title,
  description,
  modelName,
  wordmark,
  specsTitle,
  featuresTitleTemplate,
  priceLabel,
  showMoreLabel,
  showLessLabel,
  emptyValue,
  collapsedSpecsCount,
  prevLabel,
  nextLabel,
  cta,
  brochureCta,
  trims,
  activeTrim,
  cards = [],
}: ModelVariantExplorerProps) {
  const linked = trims.every(item => !!item.href);
  const [selected, setSelected] = useState(activeTrim ?? 0);
  const active = linked
    ? Math.min(Math.max(activeTrim ?? 0, 0), trims.length - 1)
    : selected;
  const [expanded, setExpanded] = useState(false);
  const [floating, setFloating] = useState(false);
  const [reserved, setReserved] = useState(0);
  const [extraHeight, setExtraHeight] = useState(0);
  const specsCardRef = useRef<HTMLDivElement>(null);
  const extraRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const trim = trims[active];
  const headSpecs = trim.specs.slice(0, collapsedSpecsCount);
  const tailSpecs = trim.specs.slice(collapsedSpecsCount);

  const single = trims.length < 2;
  const go = (next: number) =>
    setSelected((next + trims.length) % trims.length);
  const neighbour = (delta: number) =>
    trims[(active + delta + trims.length) % trims.length];

  // The hidden rows live in an overflow-hidden box, so its content height is
  // only readable with the height constraint momentarily lifted.
  const measureExtra = () => {
    const el = extraRef.current;
    if (!el) return 0;
    const previous = el.style.height;
    el.style.height = 'auto';
    const height = el.scrollHeight;
    el.style.height = previous;
    void el.offsetHeight;
    return height;
  };

  const keepToggleInView = (delta: number, pinToBottom: boolean) => {
    const rect = toggleRef.current?.getBoundingClientRect();
    if (!rect) return;

    const margin = 24;
    const floor = window.innerHeight - margin;
    const [top, bottom] = [rect.top + delta, rect.bottom + delta];

    let shift = 0;
    if (bottom > floor) shift = bottom - floor;
    else if (pinToBottom) shift = 0;
    else if (top < margin) shift = top - margin;

    if (Math.abs(shift) > 1)
      window.scrollBy({ top: shift, behavior: 'smooth' });
  };

  const toggleExpanded = () => {
    if (expanded) {
      setExpanded(false);
      keepToggleInView(-extraHeight, false);
      return;
    }
    // Captured while still collapsed: the desktop spacer holds this footprint
    // for as long as the card is lifted out of flow.
    setReserved(specsCardRef.current?.offsetHeight ?? 0);
    const extra = measureExtra();
    setExtraHeight(extra);
    setFloating(true);
    setExpanded(true);
    keepToggleInView(extra, true);
  };

  // The card only rejoins the flow once it is back at its collapsed height.
  const onExtraTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.propertyName !== 'height' || event.target !== event.currentTarget)
      return;
    if (!expanded) setFloating(false);
  };

  // Both measurements are breakpoint-dependent; drop back to collapsed rather
  // than animate against stale numbers.
  useEffect(() => {
    const onResize = () => {
      setExpanded(false);
      setFloating(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />

      {/* Mobile is a single flow (slider → trim → specs → cards); `contents`
          collapses the two desktop columns so `order-*` can interleave them. */}
      <div className="mt-6 flex flex-col gap-3.5 lg:mt-10 lg:grid lg:grid-cols-[888fr_606fr] lg:gap-x-6.25">
        <div className="contents lg:flex lg:flex-col lg:gap-2.5">
          {/* ── Variant slider ─────────────────────────────────────────── */}
          <div className="relative order-1 aspect-588/220 w-full overflow-hidden lg:order-0 lg:aspect-666/315">
            {trims.map((item, index) => (
              <CustomImage
                key={index}
                src={item.image}
                alt={item.imageAlt}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={cn(
                  'absolute inset-0 size-full transition-opacity duration-500 *:object-contain',
                  index === active ? 'opacity-100' : 'opacity-0'
                )}
              />
            ))}

            {!single && (
              <>
                <TrimControl
                  label={prevLabel}
                  href={neighbour(-1).href}
                  onSelect={() => go(active - 1)}
                  className="absolute top-1/2 left-3 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center bg-[#F1F1F1]/90 text-[#1E1E1E] transition-colors hover:bg-white lg:left-8.75 lg:size-13"
                >
                  <ArrowLeftIcon
                    className="size-4 lg:size-5"
                    strokeWidth={1.5}
                  />
                </TrimControl>
                <TrimControl
                  label={nextLabel}
                  href={neighbour(1).href}
                  onSelect={() => go(active + 1)}
                  className="absolute top-1/2 right-3 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center bg-primary text-white transition-colors hover:bg-[#A50000] lg:right-8.75 lg:size-13"
                >
                  <ArrowRightIcon
                    className="size-4 lg:size-5"
                    strokeWidth={1.5}
                  />
                </TrimControl>

                <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-2 lg:bottom-4 lg:gap-3">
                  {trims.map((item, index) => (
                    <TrimControl
                      key={index}
                      href={item.href}
                      label={item.name}
                      current={index === active}
                      onSelect={() => setSelected(index)}
                      className={cn(
                        'size-2 cursor-pointer rounded-full transition-colors lg:size-2.5',
                        index === active ? 'bg-primary' : 'bg-[#D9D9D9]'
                      )}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── Thumbnails + technical specifications ──────────────────── */}
          <div
            className="relative order-3 lg:order-0"
            style={
              floating && reserved
                ? ({ '--reserved': `${reserved}px` } as CSSProperties)
                : undefined
            }
          >
            <div
              ref={specsCardRef}
              className={cn(
                'bg-white p-4 shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] lg:p-5 lg:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]',
                // Expanded rows overlay whatever follows instead of pushing the
                // grid around — the spacer below keeps the collapsed footprint.
                floating && 'lg:absolute lg:inset-x-0 lg:top-0 lg:z-30'
              )}
            >
              {!single && (
                <>
                  <div className="no-scrollbar flex snap-x snap-mandatory gap-1.75 overflow-x-auto lg:justify-center lg:overflow-visible">
                    {trims.map((item, index) => (
                      <TrimControl
                        key={index}
                        href={item.href}
                        label={item.name}
                        current={index === active}
                        onSelect={() => setSelected(index)}
                        className="relative aspect-156/80 w-[42%] shrink-0 cursor-pointer snap-start overflow-hidden lg:w-auto lg:max-w-[calc((100%-1.75rem)/5)] lg:flex-1"
                      >
                        <CustomImage
                          src={item.image}
                          alt={item.imageAlt}
                          sizes="(min-width: 1024px) 15vw, 42vw"
                          className={cn(
                            'absolute inset-0 size-full transition-opacity duration-300 *:object-contain',
                            index === active ? 'opacity-100' : 'opacity-40'
                          )}
                        />
                      </TrimControl>
                    ))}
                  </div>

                  <div className="mt-3 flex justify-center gap-2 lg:hidden">
                    {trims.map((item, index) => (
                      <TrimControl
                        key={index}
                        href={item.href}
                        label={item.name}
                        current={index === active}
                        onSelect={() => setSelected(index)}
                        className={cn(
                          'size-2.5 cursor-pointer rounded-full transition-colors',
                          index === active ? 'bg-primary' : 'bg-[#D9D9D9]'
                        )}
                      />
                    ))}
                  </div>
                </>
              )}

              <h3
                className="mt-6 text-[20px] font-light lg:mt-7 lg:text-[26px]"
                dangerouslySetInnerHTML={{ __html: specsTitle }}
              />

              <SpecList
                specs={headSpecs}
                emptyValue={emptyValue}
                className="mt-3 lg:mt-4"
              />

              {/* Animated between 0 and its measured content height — `height:
                  auto` is not interpolable across the browsers this site ships to. */}
              <div
                ref={extraRef}
                style={{ height: expanded ? extraHeight : 0 }}
                onTransitionEnd={onExtraTransitionEnd}
                className="overflow-hidden transition-[height] duration-500 ease-out"
              >
                <SpecList specs={tailSpecs} emptyValue={emptyValue} />
              </div>

              <button
                ref={toggleRef}
                type="button"
                onClick={toggleExpanded}
                aria-expanded={expanded}
                className="mt-5 flex w-full cursor-pointer scroll-mb-6 items-center justify-center gap-2 border border-[#D6D6D6] py-3.5 text-[15px] font-light transition-colors hover:border-[#1E1E1E] lg:text-[17px]"
              >
                <span
                  dangerouslySetInnerHTML={{
                    __html: expanded ? showLessLabel : showMoreLabel,
                  }}
                />
                <ChevronDownIcon
                  strokeWidth={1.5}
                  className={cn(
                    'size-4 transition-transform',
                    expanded && 'rotate-180'
                  )}
                />
              </button>
            </div>

            {floating && reserved > 0 && (
              <div aria-hidden className="hidden lg:block lg:h-(--reserved)" />
            )}
          </div>

          <div className="order-4 grid grid-cols-1 gap-3.5 lg:order-0 lg:grid-cols-2">
            {cards.slice(0, 2).map((card, index) => (
              <FeatureImageCard
                key={index}
                card={card}
                className="aspect-583/265 lg:aspect-437/207"
              />
            ))}
          </div>
        </div>

        <div className="contents lg:flex lg:flex-col lg:gap-3.5">
          {/* ── Trim card ──────────────────────────────────────────────── */}
          <div className="order-2 flex flex-col lg:order-0">
            <div className="ml-auto h-1.25 w-1/2 bg-primary lg:h-2.25" />
            {/* min-h anchors the price/CTA block, so switching to a trim with a
                longer blurb doesn't move the buttons around. */}
            <div className="flex flex-1 flex-col bg-white p-5 shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] lg:min-h-160 lg:p-9.5 lg:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]">
              {/* Toyota Book has no bold cut, so the heavy weights here come
                  from the default Toyota Type family. */}
              <h3
                className="text-[19px] leading-[120%] font-bold uppercase lg:text-[30px]"
                dangerouslySetInnerHTML={{ __html: modelName }}
              />

              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 lg:mt-6 lg:gap-x-4">
                {trims.map((item, index) => (
                  <TrimControl
                    key={index}
                    html={item.name}
                    href={item.href}
                    current={index === active}
                    onSelect={() => setSelected(index)}
                    className={cn(
                      'cursor-pointer px-2 py-1.5 text-[11px] uppercase transition-colors lg:px-3.5 lg:py-2 lg:text-[16px]',
                      index === active
                        ? 'bg-primary font-semibold text-white'
                        : 'font-light text-[#9C9C9C] hover:text-[#1E1E1E]'
                    )}
                  />
                ))}
              </div>

              <h4 className="mt-6 text-[17px] font-light lg:mt-8 lg:text-[22px]">
                {featuresTitleTemplate.replace('{trim}', trim.name)}
              </h4>
              <div
                className="mt-3 text-[14px] leading-[175%] font-light text-[#5C5C5C] lg:mt-4 lg:text-[16px]"
                dangerouslySetInnerHTML={{ __html: trim.features }}
              />

              <div className="mt-8 flex items-baseline gap-1 lg:mt-auto lg:pt-10">
                {trim.price && (
                  <>
                    <span
                      className="text-[14px] font-light text-[#4A4A4A] lg:text-[17px]"
                      dangerouslySetInnerHTML={{ __html: priceLabel }}
                    />
                    <span
                      className="text-[30px] leading-[110%] font-light text-[#1E1E1E] lg:text-[42px]"
                      dangerouslySetInnerHTML={{ __html: trim.price }}
                    />
                  </>
                )}
              </div>

              <div className="mt-5 flex items-stretch gap-2.5 lg:mt-6">
                <div className="flex-1">
                  <CtaButton cta={cta}>
                    <ToyotaButton
                      text={cta.text ?? ''}
                      className="min-h-11.5! w-full min-w-0! text-[15px]! lg:min-h-13! lg:text-[16px]!"
                    />
                  </CtaButton>
                </div>
                <CtaButton
                  cta={brochureCta}
                  className="flex size-11.5 shrink-0 items-center justify-center border border-[#B5B5B5] text-[#1E1E1E] transition-colors hover:border-[#1E1E1E] lg:size-13"
                >
                  <FileDownIcon
                    aria-hidden
                    strokeWidth={1.4}
                    className="size-5 lg:size-6"
                  />
                  <span className="sr-only">{brochureCta.text}</span>
                </CtaButton>
              </div>

              <div
                className="toyota-display mt-7 text-[20px] leading-none font-bold tracking-[0.01em] uppercase lg:mt-9 lg:text-[26px]"
                dangerouslySetInnerHTML={{ __html: wordmark }}
              />
            </div>
          </div>

          {cards.slice(2).map((card, index) => (
            <FeatureImageCard
              key={index}
              card={card}
              className={cn(
                'aspect-583/265 lg:order-0 lg:aspect-auto lg:min-h-37.5 lg:flex-1',
                index === 0 ? 'order-5' : 'order-6'
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TrimControl({
  href,
  label,
  current,
  onSelect,
  className,
  html,
  children,
}: {
  href?: string;
  label?: string;
  current?: boolean;
  onSelect: () => void;
  className: string;
  html?: string;
  children?: ReactNode;
}) {
  const shared = {
    className,
    'aria-label': label,
    'aria-current': current,
    ...(html ? { dangerouslySetInnerHTML: { __html: html } } : {}),
  };

  return href ? (
    <Link href={href} scroll={false} {...shared}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onSelect} {...shared}>
      {children}
    </button>
  );
}

function SpecList({
  specs,
  emptyValue,
  className,
}: {
  specs: SpecRow[];
  emptyValue: string;
  className?: string;
}) {
  return (
    <dl className={cn('grid grid-cols-1 gap-x-8 lg:grid-cols-2', className)}>
      {specs.map(spec => (
        <div
          key={spec.label}
          className="flex items-center gap-3 border-b border-[#E6E6E6] py-2.75 lg:py-2.5"
        >
          <SpecIcon src={spec.icon} className="size-4.5" />
          <dt
            className="text-[14px] font-light text-[#7A7A7A] lg:text-[15px]"
            dangerouslySetInnerHTML={{ __html: spec.label }}
          />
          <dd
            className="ml-auto pl-2 text-right text-[14px] text-[#1E1E1E] lg:text-[15px]"
            dangerouslySetInnerHTML={{ __html: spec.value || emptyValue }}
          />
        </div>
      ))}
    </dl>
  );
}

function FeatureImageCard({
  card,
  className,
}: {
  card: FeatureCard;
  className?: string;
}) {
  return (
    <article className={cn('group relative overflow-hidden', className)}>
      <CustomImage
        src={card.image}
        alt={card.imageAlt}
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-103"
      />
      {/* Keeps the caption legible over the lighter photos. */}
      <div className="absolute inset-x-0 bottom-0 h-[65%] bg-linear-to-t from-black/85 via-black/40 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-4 lg:p-6">
        <div className="min-w-0 flex-1">
          <h3
            className="text-[17px] leading-tight font-bold text-white lg:text-[20px]"
            dangerouslySetInnerHTML={{ __html: card.title }}
          />
          <div
            className="mt-1 text-[13px] leading-[135%] font-light text-white/90 lg:text-[15px]"
            dangerouslySetInnerHTML={{ __html: card.description }}
          />
        </div>
        <ArrowRightIcon
          aria-hidden
          strokeWidth={1.5}
          className="mb-0.5 size-5 shrink-0 text-white lg:size-6"
        />
      </div>

      <CtaButton cta={card.cta} className="absolute inset-0 z-10">
        <span className="sr-only">{card.cta.text}</span>
      </CtaButton>
    </article>
  );
}
