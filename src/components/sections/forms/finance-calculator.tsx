'use client';

import { CSSProperties, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { useTenant } from '@/contexts/tenant-context';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';
import './finance-calculator.css';

type ImageAsset = {
  image: string;
  imageAlt: string;
};

/**
 * The model's name drawn as artwork — the Toyota wordmark, with the powertrain
 * badge already part of the lockup where the model carries one. It replaces the
 * typeset name over the panel photo; markets without the artwork fall back to
 * the plain name and a separate badge.
 *
 * The lockups are cropped to different amounts of surrounding space, so each
 * one carries the width it should occupy rather than sharing a height that
 * would render them at visibly different sizes.
 */
type Lockup = ImageAsset & {
  /** Intrinsic ratio, e.g. `"1273/218"` — reserves the box before it loads. */
  aspectRatio: string;
  /** Rendered width as a percentage of the panel photo, e.g. `"44%"`. */
  width: string;
};

type ColorOption = {
  name: string;
  swatch: string;
  /** The pair of full-car renders shown under the swatches in this colour.
   *  Falls back to the variant's own pair, which is what a market uses until
   *  every colour has actually been shot. */
  images?: ImageAsset[];
};

/**
 * A trim — a price, the wide shot that heads the panel, and the colours it can
 * be ordered in. Everything that differs between trims of the same model hangs
 * here rather than on the model, so a GR Sport can carry its own hero and its
 * own palette without the model sprouting parallel lists.
 */
type Variant = {
  name: string;
  /** Full price of the car in this trim — not an increment over a base one. */
  price: number;
  /** Heads the calculator panel — top right in the design. */
  hero: ImageAsset;
  /** Powertrain lockup laid over the hero; omitted on petrol-only trims. */
  badge?: ImageAsset;
  /** Renders for any colour that doesn't carry its own pair. */
  images: ImageAsset[];
  /** Swatch selected on first paint — usually the finish the renders above
   *  were shot in. */
  initialColorIndex: number;
  colors: ColorOption[];
};

/**
 * One programme sheet exactly as the bank publishes it: down-payment rows by
 * term-in-months columns. `rates[row][column]` is the annual rate in percent,
 * or `null` where that combination is not lent at all ("не выдаётся").
 *
 * Rows and columns are both ascending and both free to be irregular
 * (30/35/40/45/50/60/70 down, 6/12/18/24/36/48/60 months) — the sliders step
 * through them by index, so the gaps never have to be even, and the two arrays
 * are the whole slider definition: first value is the floor, last is the
 * ceiling, and the stops in between are exactly the ones the bank sells.
 *
 * The scale does not shrink with the chosen row, which is why an unlent cell
 * has to be a `null` the panel can report rather than a stop it hides.
 */
type RateSheet = {
  /** Which tab this sheet answers for — a `programmes[].id`. */
  programmeId: string;
  /** Both omitted on a market that finances in-house — see `banks` below. */
  bankId?: string;
  conditionId?: string;
  downPayments: number[];
  terms: number[];
  rates: (number | null)[][];
};

type ModelOption = {
  name: string;
  /** Small line under the name on the thumbnail — powertrain in the design. */
  subLabel: string;
  /** Dark front-on shot for the model strip — top left in the design. */
  thumbnail: ImageAsset;
  /** Wordmark laid over the panel photo; falls back to the typeset name. */
  nameImage?: Lockup;
  variants: Variant[];
  /** One sheet per programme the model can be financed under, times each
   *  bank and set of lending conditions that offers it. */
  rateSheets: RateSheet[];
};

/** A financing product — one tab, and the values its sliders open on. */
type Programme = {
  id: string;
  label: string;
  defaults: {
    downPaymentPercent: number;
    termMonths: number;
  };
};

/** The unit reads differently in each of the three places it appears. */
type CurrencyLabels = {
  /** Beside a variant price — "сум". */
  variant: string;
  /** Beside the headline vehicle price in the summary card — "UZS". */
  headline: string;
  /** Beside every other figure — "uzs". */
  metric: string;
  /** What sits between the figure and the unit. A word wants a space
   *  ("1.206.200.000 uzs"); a symbol reads better tight against it
   *  ("37,000$"). */
  gap: string;
};

type NamedOption = {
  id: string;
  name: string;
};

export type FinanceCalculatorProps = SectionBaseProps & {
  title: string;
  modelStepLabel: string;
  variantStepLabel: string;
  colorStepLabel: string;
  /** Bound to the selects' aria-label, so both stay plain text. */
  bankLabel: string;
  conditionLabel: string;
  downPaymentLabel: string;
  loanTermLabel: string;
  monthsSuffix: string;
  /** Prefix the sliders' floor and ceiling captions — "min" / "max". */
  minLabel: string;
  maxLabel: string;
  vehiclePriceLabel: string;
  /** Disclaimer under the headline price. */
  vehiclePriceNote: string;
  rateLabel: string;
  loanAmountLabel: string;
  monthlyPaymentLabel: string;
  /** Stands in for the rate and the payment on a combination the bank marks as
   *  not lent — the sliders still reach it, so it has to say so. */
  unavailableLabel: string;
  currency: CurrencyLabels;
  /** Groups the thousands — "." in this market, a space in others. */
  thousandsSeparator: string;
  /** Stands the colour picking down while a market has only one set of
   *  renders: the swatches go, and the line under the heading stops naming a
   *  finish that can't be changed. The step and the cars themselves stay.
   *  Remove it the moment per-colour renders land. */
  colorsUnavailable?: boolean;
  /** Replaces the colour name while `colorsUnavailable` — the step is showing
   *  the model rather than a paint job, so the line describes the pair of
   *  renders instead. */
  colorsUnavailableNote?: string;
  /** Model selected on first paint, so the section can open on the one the
   *  design leads with rather than whichever sits first in the strip. */
  initialModelIndex: number;
  /** The tabs, in order; the first one a model has a sheet for opens. */
  programmes: Programme[];
  /** Each select is rendered only where the market has something to name, and
   *  is disabled once it holds a single option; omit both on a market that
   *  finances in-house and the panel drops from the tabs to the sliders. */
  banks?: NamedOption[];
  conditions?: NamedOption[];
  ctas: CtaData[];
  models: ModelOption[];
};

/** Static so Tailwind keeps them — the strip is three wide in the design and
 *  the tabs two. */
const COLUMNS: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
};

/** Crossfade length; must match the `duration-500` on the arriving photo. */
const FADE_MS = 500;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** Money is floored, never rounded up — the page must not quote a payment
 *  lower than the schedule charges, nor invent a som that isn't owed. */
const formatNumber = (value: number, separator: string) =>
  Math.floor(value).toLocaleString('en-US').replaceAll(',', separator);

/** Two decimals at most, none on a whole number: `14.76%`, `0%`. */
const formatRate = (rate: number) => `${Number(rate.toFixed(2))}%`;

const annuity = (principal: number, annualRate: number, months: number) => {
  if (months <= 0) return 0;

  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate <= 0) return principal / months;

  const growth = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * growth) / (growth - 1);
};

/** Snaps a remembered value onto what the current sheet offers, so switching
 *  model or bank never strands the sliders on a combination that isn't sold. */
const nearestIndex = (values: number[], target: number) => {
  let best = 0;
  values.forEach((value, index) => {
    if (Math.abs(value - target) < Math.abs(values[best] - target))
      best = index;
  });
  return best;
};

/** Pins the track's colour break to the thumb centre, which travels between
 *  half a thumb in from either end rather than 0%–100%. A scale with a single
 *  stop reads as complete rather than empty. */
const trackFill = (index: number, count: number): CSSProperties => {
  const percent = count > 1 ? (index / (count - 1)) * 100 : 100;

  return {
    '--fc-fill': `calc(${percent}% + ${(0.5 - percent / 100).toFixed(4)} * var(--fc-thumb))`,
  } as CSSProperties;
};

function StepHeading({ step, label }: { step: string; label: string }) {
  return (
    <h3 className="flex items-center gap-[7px] md:gap-[11px]">
      <span
        className="border border-black/30 px-2 py-1.5 text-[17.25px] leading-none text-[#1e1e1e] md:px-2.75 md:py-2 md:text-[24.14px]"
        dangerouslySetInnerHTML={{ __html: step }}
      />
      <span
        className="text-[17.25px] font-semibold text-[#1e1e1e] md:text-[24.14px]"
        dangerouslySetInnerHTML={{ __html: label }}
      />
    </h3>
  );
}

/**
 * Locked shut while it holds a single option — and with the chevron dropped
 * rather than greyed, so the field reads as a statement of who lends rather
 * than a control that ignores every click. The arrow comes back on its own the
 * moment a second bank or set of conditions lands; the reserved space goes with
 * it, since a lone name has no need of the gutter.
 */
function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: NamedOption[];
  onChange: (id: string) => void;
}) {
  const locked = options.length < 2;

  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        disabled={locked}
        onChange={event => onChange(event.target.value)}
        className={cn(
          'w-full appearance-none truncate border border-[#d5d5d5] bg-white py-2.25 pl-3.25 text-[13px] text-[#1e1e1e] md:py-2.75 md:pl-[18px] md:text-[18px]',
          locked
            ? 'cursor-not-allowed pr-3.25 opacity-70 md:pr-[18px]'
            : 'pr-10 md:pr-12'
        )}
      >
        {options.map(option => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      {!locked && (
        <ChevronDown
          aria-hidden
          strokeWidth={1.5}
          className="pointer-events-none absolute top-1/2 right-3.25 size-[18px] -translate-y-1/2 text-[#1e1e1e] md:right-[18px] md:size-[26px]"
        />
      )}
    </div>
  );
}

/**
 * Every photo that can appear in one slot, mounted at once and stacked, with
 * only the current one at full opacity.
 *
 * Swapping the `src` of a single element — or remounting it on a key — shows
 * the gap between the old photo being torn down and the new one arriving, which
 * reads as a flash on every trim change. Holding them all in place means the
 * browser has each one decoded after its first showing and a switch is a pure
 * opacity crossfade. They are deduplicated by URL, so trims that share a photo
 * cost one element, and they load lazily with the rest of the section.
 */
function ImageStack({
  images,
  activeImage,
  className,
  imageClassName,
}: {
  images: ImageAsset[];
  activeImage?: string;
  className?: string;
  imageClassName?: string;
}) {
  // The photo being replaced, held at full opacity underneath until the new one
  // has finished arriving. Fading one out while the other fades in leaves both
  // part-transparent halfway through, and the page behind shows — on white that
  // reads as a flash. Keeping the old one opaque below means the incoming photo
  // always crosses over something solid.
  const [outgoing, setOutgoing] = useState(activeImage);

  useEffect(() => {
    if (activeImage === outgoing) return;

    const done = setTimeout(() => setOutgoing(activeImage), FADE_MS);
    return () => clearTimeout(done);
  }, [activeImage, outgoing]);

  return (
    // `isolate` keeps the arriving photo's `z-10` inside this stack. Without it
    // that z-index competes in the panel's own stacking context and lifts the
    // photo over the scrim, the wordmark and the price.
    <div className={cn('relative isolate', className)}>
      {images.map(asset => {
        const active = asset.image === activeImage;
        const holding = !active && asset.image === outgoing;

        return (
          <CustomImage
            key={asset.image}
            src={asset.image}
            // Only the visible car should be announced or described.
            alt={active ? asset.imageAlt : ''}
            aria-hidden={!active}
            className={cn(
              'absolute inset-0 size-full',
              // Only the arriving photo animates; the one underneath cuts away
              // once it is covered, which nobody can see.
              active &&
                'z-10 opacity-100 transition-opacity duration-500 ease-out',
              holding && 'opacity-100',
              !active && !holding && 'opacity-0',
              imageClassName
            )}
          />
        );
      })}
    </div>
  );
}

/** Floor and ceiling captions under a track. The floor is dropped when the
 *  scale has a single stop, which is how the design draws the Camry's term. */
function SliderScale({ min, max }: { min?: string; max: string }) {
  return (
    <div className="mt-[3px] flex items-center justify-between text-[9px] text-[#b5b5b5] md:mt-1 md:text-[13px]">
      <span>{min ?? ''}</span>
      <span>{max}</span>
    </div>
  );
}

/**
 * Three-step configurator (model, variant, colour) beside a financing panel
 * driven by the partner banks' own rate sheets. The panel is a shadowed card
 * from lg up and runs flush with the page below that, where it stacks under
 * the steps.
 */
export default function FinanceCalculator({
  id,
  title,
  modelStepLabel,
  variantStepLabel,
  colorStepLabel,
  bankLabel,
  conditionLabel,
  downPaymentLabel,
  loanTermLabel,
  monthsSuffix,
  minLabel,
  maxLabel,
  vehiclePriceLabel,
  vehiclePriceNote,
  rateLabel,
  loanAmountLabel,
  monthlyPaymentLabel,
  unavailableLabel,
  currency,
  thousandsSeparator,
  colorsUnavailable,
  colorsUnavailableNote,
  initialModelIndex,
  programmes,
  banks,
  conditions,
  ctas,
  models,
}: FinanceCalculatorProps) {
  const [modelIndex, setModelIndex] = useState(initialModelIndex);
  const [variantIndex, setVariantIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(
    models[initialModelIndex].variants[0].initialColorIndex
  );
  const [programmeId, setProgrammeId] = useState(programmes[0].id);
  const [bankId, setBankId] = useState('');
  const [conditionId, setConditionId] = useState('');
  /** Each tab keeps its own pick, so flipping between them doesn't reset the
   *  other — a 0% deal and a credit deal have quite different sensible terms. */
  const [wanted, setWanted] = useState(() =>
    Object.fromEntries(
      programmes.map(programme => [programme.id, programme.defaults])
    )
  );

  const { regionId } = useTenant();

  const model = models[modelIndex];
  const variant =
    model.variants[clamp(variantIndex, 0, model.variants.length - 1)];
  const color = variant.colors[clamp(colorIndex, 0, variant.colors.length - 1)];
  const colorStepNote = colorsUnavailable ? colorsUnavailableNote : color.name;
  const money = (value: number) => formatNumber(value, thousandsSeparator);
  /** A figure with its unit, joined the way this market writes it. */
  const priced = (value: number, unit: string) =>
    `${money(value)}${currency.gap}${unit}`;

  const selectModel = (index: number) => {
    setModelIndex(index);
    setVariantIndex(0);
    setColorIndex(models[index].variants[0].initialColorIndex);
  };

  const selectVariant = (index: number) => {
    setVariantIndex(index);
    setColorIndex(model.variants[index].initialColorIndex);
  };

  // Bank and conditions fall back to the first the model actually offers, so a
  // pick that doesn't survive a model change resolves instead of going blank.
  const modelBanks = (banks ?? []).filter(option =>
    model.rateSheets.some(sheet => sheet.bankId === option.id)
  );
  const bank = modelBanks.find(option => option.id === bankId) ?? modelBanks[0];

  const modelConditions = (conditions ?? []).filter(option =>
    model.rateSheets.some(
      sheet =>
        (!bank || sheet.bankId === bank.id) && sheet.conditionId === option.id
    )
  );
  const condition =
    modelConditions.find(option => option.id === conditionId) ??
    modelConditions[0];

  // An absent select is a wildcard rather than a filter, so a market with no
  // partner banks matches its sheets on the programme alone.
  const sheetFor = (programme: string) =>
    model.rateSheets.find(
      sheet =>
        sheet.programmeId === programme &&
        (!bank || sheet.bankId === bank.id) &&
        (!condition || sheet.conditionId === condition.id)
    );

  // A model the bank runs no 0% offer on shouldn't strand the user on an empty
  // tab, so the active one falls through to the first with figures behind it.
  const programme =
    (sheetFor(programmeId) && programmes.find(one => one.id === programmeId)) ||
    programmes.find(one => sheetFor(one.id)) ||
    programmes[0];
  const sheet = sheetFor(programme.id);

  const downPayments = sheet?.downPayments ?? [];
  const terms = sheet?.terms ?? [];
  const want = wanted[programme.id] ?? programme.defaults;

  const downIndex = nearestIndex(downPayments, want.downPaymentPercent);
  const termIndex = nearestIndex(terms, want.termMonths);

  const downPercent = downPayments[downIndex] ?? 0;
  const termMonths = terms[termIndex] ?? 0;
  const rate = sheet?.rates[downIndex]?.[termIndex] ?? null;

  const price = variant.price;
  const downPayment = (price * downPercent) / 100;
  const loanAmount = price - downPayment;

  const monthlyPayment =
    rate === null ? null : annuity(loanAmount, rate, termMonths);

  const metrics: [string, string][] = [
    [rateLabel, rate === null ? unavailableLabel : formatRate(rate)],
    [loanAmountLabel, priced(loanAmount, currency.metric)],
    [
      monthlyPaymentLabel,
      monthlyPayment === null
        ? unavailableLabel
        : priced(monthlyPayment, currency.metric),
    ],
  ];

  /**
   * What the visitor configured, carried into whichever form the CTA opens so
   * the enquiry arrives with the quote attached rather than just a phone number.
   *
   * Aimed at the fields an agent actually reads. On the ticket system's General
   * Inquiry screen the agent sees Name, Phone, Type, Vehicle, Subject and
   * Message — `AdditionalData` is stored on the ticket but is not rendered
   * anywhere in that UI, so the quote has to travel in `message` to be seen at
   * all. `additionalData` is still sent: it keeps the same figures in machine
   * -readable form for exports and reporting.
   *
   * `regionId` is repeated inside `additionalData` on purpose. The form engine
   * merges the tag's payload over the structure JSON's and the merge is
   * shallow, so an `additionalData` sent from here would otherwise replace —
   * and silently drop — the one the tenant's structure file supplies.
   *
   * The labels below reach the ticket as plain text, so keep them free of
   * markup even though the section renders them as rich text elsewhere.
   */
  const partner = [bank?.name, condition?.name].filter(Boolean).join(' — ');
  const quote = [
    programme.label,
    `${downPaymentLabel} ${downPercent}% · ${priced(downPayment, currency.metric)}`,
    `${loanTermLabel} ${termMonths} ${monthsSuffix}`,
    `${vehiclePriceLabel}: ${priced(price, currency.metric)}`,
    `${rateLabel}: ${rate === null ? unavailableLabel : formatRate(rate)}`,
    `${loanAmountLabel}: ${priced(loanAmount, currency.metric)}`,
    `${monthlyPaymentLabel}: ${
      monthlyPayment === null
        ? unavailableLabel
        : priced(monthlyPayment, currency.metric)
    }`,
    partner,
  ]
    .filter(Boolean)
    .join('\n');

  const selection = {
    vehicle: `Toyota ${model.name} ${variant.name}`,
    subject: `${programme.label} — ${model.name} ${variant.name}`,
    message: quote,
    additionalData: {
      ...(regionId ? { regionId } : {}),
      programme: programme.id,
      ...(bank ? { bank: bank.name } : {}),
      ...(condition ? { lendingConditions: condition.name } : {}),
      price: priced(price, currency.metric),
      downPayment: `${downPercent}% · ${priced(downPayment, currency.metric)}`,
      term: `${termMonths} ${monthsSuffix}`,
      rate: rate === null ? unavailableLabel : formatRate(rate),
      monthlyPayment:
        monthlyPayment === null
          ? unavailableLabel
          : priced(monthlyPayment, currency.metric),
    },
  };

  const setWantedValue = (
    key: 'downPaymentPercent' | 'termMonths',
    value: number
  ) =>
    setWanted(current => ({
      ...current,
      [programme.id]: { ...current[programme.id], [key]: value },
    }));

  const sliderClassName =
    'fc-range block w-full [--fc-thumb:16px] md:[--fc-thumb:21px]';

  // Every photo the panel and the render row can ever show, gathered once so
  // both can crossfade instead of swapping a src. Deduplicated by URL, which
  // collapses the trims and colours that share artwork down to one element.
  const dedupe = (assets: ImageAsset[]) => [
    ...new Map(assets.map(asset => [asset.image, asset])).values(),
  ];

  const everyVariant = models.flatMap(one => one.variants);
  const heroStack = dedupe(everyVariant.map(one => one.hero));

  /** Each colour may override the pair, so every set a variant can show. */
  const renderSets = everyVariant.flatMap(one => [
    one.images,
    ...one.colors.map(option => option.images ?? one.images),
  ]);
  const slotCount = Math.max(...renderSets.map(set => set.length));
  const renderSlots = Array.from({ length: slotCount }, (_, slot) =>
    dedupe(renderSets.map(set => set[slot]).filter(Boolean))
  );
  const activeRenders = color.images ?? variant.images;

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <div className="flex flex-col gap-[30px] lg:flex-row lg:gap-[42px]">
        {/* Configurator */}
        <div className="flex min-w-0 flex-1 flex-col gap-[22px] md:gap-10">
          <div>
            <StepHeading step="01" label={modelStepLabel} />

            <div
              className={cn(
                'mt-[10px] grid gap-[7px] md:mt-[18px] md:gap-[18px]',
                COLUMNS[models.length] ?? 'grid-cols-3'
              )}
            >
              {models.map((option, index) => (
                <button
                  key={option.name}
                  type="button"
                  aria-pressed={index === modelIndex}
                  onClick={() => selectModel(index)}
                  className="relative aspect-[976/965] cursor-pointer overflow-hidden text-left"
                >
                  <CustomImage
                    src={option.thumbnail.image}
                    alt={option.thumbnail.imageAlt}
                    className="absolute inset-0 size-full"
                  />

                  {/* The picked model reads at full brightness; the rest sink
                      behind a scrim, and only the picked one keeps the belt. */}
                  {/* Both layers stay mounted so the swap fades and the belt
                      wipes out from the edge rather than blinking. */}
                  <span
                    aria-hidden
                    className={cn(
                      'absolute inset-0 bg-black/55 transition-opacity duration-300',
                      index === modelIndex && 'opacity-0'
                    )}
                  />
                  <span
                    aria-hidden
                    className={cn(
                      'absolute inset-y-0 left-0 w-1 origin-left bg-primary transition-transform duration-300',
                      index === modelIndex ? 'scale-x-100' : 'scale-x-0'
                    )}
                  />

                  <span className="absolute bottom-0 left-0 w-full px-[5px] py-[5px] md:px-[13px] md:py-[11px]">
                    <span
                      className="block text-[10px] leading-[115%] text-white uppercase md:text-[14px]"
                      dangerouslySetInnerHTML={{ __html: option.name }}
                    />
                    <span
                      className="block text-[7px] leading-[115%] text-white/70 uppercase md:text-[9.85px]"
                      dangerouslySetInnerHTML={{ __html: option.subLabel }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <StepHeading step="02" label={variantStepLabel} />

            {/* From md up every model's list is mounted into the same grid
                cell, so the box is always as tall as the longest one and
                switching model doesn't shove the colour step down the page.
                Phones show only the live list — there the reflow is cheaper
                than six trims' worth of reserved blank space. */}
            <div className="mt-[10px] md:mt-[18px] md:grid">
              {models.map(one => {
                const live = one === model;

                return (
                  <div
                    key={one.name}
                    aria-hidden={!live}
                    // One per row on phones — a full som price and a trim name
                    // have no chance of sharing 160px.
                    className={cn(
                      // `content-start` keeps the rows at their natural height:
                      // sharing a cell with the longest list stretches this one
                      // to match, and a grid's default align-content would hand
                      // that spare height to the rows, blowing a lone trim up to
                      // the full box.
                      'grid grid-cols-1 content-start gap-[9px] md:col-start-1 md:row-start-1 md:grid-cols-2 md:gap-x-[18px] md:gap-y-[23px] md:transition-opacity md:duration-300',
                      !live &&
                        'hidden md:pointer-events-none md:grid md:opacity-0'
                    )}
                  >
                    {one.variants.map((option, index) => {
                      const picked = live && index === variantIndex;

                      return (
                        <button
                          key={option.name}
                          type="button"
                          aria-pressed={picked}
                          tabIndex={live ? undefined : -1}
                          onClick={() => live && selectVariant(index)}
                          className={cn(
                            'flex cursor-pointer items-center justify-between gap-3 border px-[13px] py-2 transition-colors md:px-[21px] md:py-[14px]',
                            picked
                              ? 'border-primary bg-primary shadow-[0_4px_14px_rgba(0,0,0,0.18)]'
                              : 'border-[#d5d5d5] hover:border-primary'
                          )}
                        >
                          <span
                            className={cn(
                              'truncate text-[13px] uppercase md:text-[20px]',
                              picked ? 'text-white' : 'text-[#3c3c3c]'
                            )}
                            dangerouslySetInnerHTML={{ __html: option.name }}
                          />
                          <span
                            className={cn(
                              'shrink-0 text-[10px] font-light md:text-[15px]',
                              picked ? 'text-white/70' : 'text-[#b5b5b5]'
                            )}
                          >
                            {priced(option.price, currency.variant)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <StepHeading step="03" label={colorStepLabel} />

            {/* Names the finish the cars below are shown in — or, where there
                is no finish to pick, says what the pair of renders is for. */}
            {colorStepNote && (
              <div
                className="mt-[10px] text-[11px] text-[#b5b5b5] md:mt-[18px] md:text-[17px]"
                dangerouslySetInnerHTML={{ __html: colorStepNote }}
              />
            )}

            {/* Only the swatches stand down while a market has a single set of
                renders — the step keeps its heading and its cars; picking is
                what would do nothing. */}
            {!colorsUnavailable && (
              <div
                role="group"
                aria-label={colorStepLabel}
                className="mt-[6px] flex flex-wrap gap-[13px] md:mt-[10px] md:gap-[29px]"
              >
                {variant.colors.map((option, index) => (
                  <button
                    key={option.name}
                    type="button"
                    title={option.name}
                    aria-label={option.name}
                    aria-pressed={index === colorIndex}
                    onClick={() => setColorIndex(index)}
                    style={{ backgroundColor: option.swatch }}
                    className={cn(
                      'size-[24px] cursor-pointer transition-colors md:size-[42px]',
                      index === colorIndex
                        ? 'border-2 border-primary'
                        : 'border border-black/10 hover:border-black/40'
                    )}
                  />
                ))}
              </div>
            )}

            {/* Renders sit on white in the source files, so they're contained
                rather than cropped — a common box keeps the pair level. The
                gap stays tight so the cars themselves get the width. */}
            <div className="mt-6 grid grid-cols-2 gap-[6px] md:mt-10 md:gap-[18px]">
              {renderSlots.map((slot, index) => (
                <ImageStack
                  key={index}
                  images={slot}
                  activeImage={activeRenders[index]?.image}
                  className="aspect-3/2 w-full"
                  imageClassName="[&_img]:object-contain"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Calculator panel */}
        <div className="w-full shrink-0 lg:w-[695px] lg:bg-white lg:shadow-[0_4px_30px_rgba(0,0,0,0.12)]">
          <div className="relative aspect-[2799/1308] w-full overflow-hidden">
            <ImageStack
              images={heroStack}
              activeImage={variant.hero.image}
              className="absolute inset-0 size-full"
            />

            {/* The wordmark and the price are white over whatever photo the
                market supplies, so the panel darkens its own top edge rather
                than depending on every hero being dark where they sit. */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-[62%] bg-linear-to-b from-black/60 via-black/25 to-transparent"
            />
            {/* Below md the price drops to the bottom-left corner, which the
                top layer doesn't reach. */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-t from-black/60 to-transparent md:hidden"
            />

            <div className="absolute top-[14px] left-[10px] w-full md:top-[26px] md:left-8">
              {model.nameImage ? (
                <CustomImage
                  src={model.nameImage.image}
                  alt={model.nameImage.imageAlt}
                  aspectRatio={model.nameImage.aspectRatio}
                  style={{ width: model.nameImage.width }}
                  className="[&_img]:object-contain [&_img]:object-left"
                />
              ) : (
                <>
                  <div
                    className="text-[17.25px] leading-none font-semibold tracking-[0.02em] text-white uppercase md:text-[25.11px]"
                    dangerouslySetInnerHTML={{ __html: model.name }}
                  />
                  {variant.badge && (
                    <CustomImage
                      src={variant.badge.image}
                      alt={variant.badge.imageAlt}
                      className="mt-[6px] aspect-293/71 w-[42px] md:mt-[9px] md:w-18"
                    />
                  )}
                </>
              )}
            </div>

            {/* Top-right beside the name on desktop, bottom-left on mobile. */}
            <p className="absolute bottom-[11px] left-[10px] text-[22px] leading-none font-semibold text-white md:top-[26px] md:right-8 md:bottom-auto md:left-auto md:text-[23px]">
              {money(price)}
              {currency.gap}
              <span className="text-[15px] font-normal">{currency.metric}</span>
            </p>
          </div>

          <div className="md:px-8 md:pb-8">
            <div
              className={cn(
                'mt-[23px] grid border border-[#d5d5d5] md:mt-[30px]',
                COLUMNS[programmes.length] ?? 'grid-cols-2'
              )}
            >
              {programmes.map(option => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={programme.id === option.id}
                  disabled={!sheetFor(option.id)}
                  onClick={() => setProgrammeId(option.id)}
                  className={cn(
                    'cursor-pointer py-2.25 text-[14.78px] transition-colors disabled:cursor-not-allowed disabled:opacity-40 md:py-[13px] md:text-[21px]',
                    programme.id === option.id
                      ? // Lifted the same way the picked trim is.
                        'bg-primary text-white shadow-[0_4px_14px_rgba(0,0,0,0.18)]'
                      : 'text-[#1e1e1e] enabled:hover:bg-black/5'
                  )}
                  dangerouslySetInnerHTML={{ __html: option.label }}
                />
              ))}
            </div>

            <div className="mt-[18px] flex flex-col gap-[13px] md:mt-6">
              {bank && (
                <Select
                  label={bankLabel}
                  value={bank.id}
                  options={modelBanks}
                  onChange={setBankId}
                />
              )}
              {condition && (
                <Select
                  label={conditionLabel}
                  value={condition.id}
                  options={modelConditions}
                  onChange={setConditionId}
                />
              )}
            </div>

            <div className="mt-[18px] md:mt-[22px]">
              <div className="flex items-baseline justify-between gap-4">
                <div
                  className="text-[13px] text-[#1e1e1e] md:text-[18px]"
                  dangerouslySetInnerHTML={{ __html: downPaymentLabel }}
                />
                <p className="text-[13px] md:text-[18px]">
                  <span className="text-primary">{downPercent}%</span>
                  <span className="text-[#1e1e1e]">
                    {' · '}
                    {priced(downPayment, currency.metric)}
                  </span>
                </p>
              </div>
              <input
                type="range"
                aria-label={downPaymentLabel}
                min={0}
                max={Math.max(1, downPayments.length - 1)}
                step={1}
                disabled={downPayments.length < 2}
                value={downPayments.length < 2 ? 1 : downIndex}
                onChange={event =>
                  setWantedValue(
                    'downPaymentPercent',
                    downPayments[Number(event.target.value)]
                  )
                }
                style={trackFill(downIndex, downPayments.length)}
                className={cn(
                  sliderClassName,
                  'mt-[7px] disabled:cursor-not-allowed disabled:opacity-70 md:mt-2.5'
                )}
              />
              {downPayments.length > 0 && (
                <SliderScale
                  min={
                    downPayments.length > 1
                      ? `${minLabel} ${downPayments[0]}%`
                      : undefined
                  }
                  max={`${maxLabel} ${downPayments[downPayments.length - 1]}%`}
                />
              )}
            </div>

            <div className="mt-[14px] md:mt-[18px]">
              <div className="flex items-baseline justify-between gap-4">
                <div
                  className="text-[13px] text-[#1e1e1e] md:text-[18px]"
                  dangerouslySetInnerHTML={{ __html: loanTermLabel }}
                />
                <p className="text-[13px] md:text-[18px]">
                  <span className="text-primary">{termMonths}</span>
                  <span className="text-[#1e1e1e]"> {monthsSuffix}</span>
                </p>
              </div>
              <input
                type="range"
                aria-label={loanTermLabel}
                min={0}
                max={Math.max(1, terms.length - 1)}
                step={1}
                disabled={terms.length < 2}
                value={terms.length < 2 ? 1 : termIndex}
                onChange={event =>
                  setWantedValue(
                    'termMonths',
                    terms[Number(event.target.value)]
                  )
                }
                style={trackFill(termIndex, terms.length)}
                className={cn(
                  sliderClassName,
                  'mt-[7px] disabled:cursor-not-allowed disabled:opacity-70 md:mt-2.5'
                )}
              />
              {terms.length > 0 && (
                <SliderScale
                  min={
                    terms.length > 1
                      ? `${minLabel} ${terms[0]} ${monthsSuffix}`
                      : undefined
                  }
                  max={`${maxLabel} ${terms[terms.length - 1]} ${monthsSuffix}`}
                />
              )}
            </div>

            <div className="mt-[22px] border-y border-r border-l-4 border-[#e5e5e5] border-l-primary px-[11px] pt-[10px] pb-3 md:mt-[26px] md:px-6 md:pt-[18px] md:pb-4">
              <div
                className="text-[9px] text-[#8a8a8a] md:text-[14.5px]"
                dangerouslySetInnerHTML={{ __html: vehiclePriceLabel }}
              />

              <p className="mt-[2px] flex items-baseline gap-[7px] md:mt-[3px]">
                <span className="text-[28px] leading-none text-[#1e1e1e] md:text-[40px]">
                  {money(price)}
                </span>
                <span
                  className="text-[13px] leading-none text-primary md:text-[22px]"
                  dangerouslySetInnerHTML={{ __html: currency.headline }}
                />
              </p>

              <p
                className="mt-[6px] text-[8px] text-[#8a8a8a] md:mt-2 md:text-[12.5px]"
                dangerouslySetInnerHTML={{ __html: vehiclePriceNote }}
              />

              <dl className="mt-[10px] grid grid-cols-3 border-t border-[#e5e5e5] md:mt-[13px]">
                {metrics.map(([label, value]) => (
                  <div
                    key={label}
                    className="pt-2 not-first:border-l not-first:border-[#e5e5e5] not-first:pl-2.5 md:pt-3 md:not-first:pl-4"
                  >
                    <dt
                      className="text-[8px] text-[#8a8a8a] md:text-[13.5px]"
                      dangerouslySetInnerHTML={{ __html: label }}
                    />
                    <dd className="mt-[2px] text-[11px] font-semibold text-primary md:mt-[5px] md:text-[17px]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-[22px] flex flex-col gap-[10px] md:mt-[26px]">
              {ctas.map((cta, index) => (
                <CtaButton
                  key={index}
                  cta={{
                    ...cta,
                    // The live quote wins over anything the content pins, so
                    // the enquiry can't arrive describing a stale selection.
                    extraPayload: { ...cta.extraPayload, ...selection },
                  }}
                  className="block w-full"
                >
                  <ToyotaButton
                    text={cta.text}
                    variant={index === 0 ? 'primary' : 'outline'}
                    className={cn(
                      'min-h-[37px] w-full min-w-0 text-[14.78px] md:min-h-[46px] md:min-w-0 md:text-[19px]',
                      index !== 0 &&
                        'border-[#d5d5d5] text-[#1e1e1e] md:border-[#d5d5d5]'
                    )}
                  />
                </CtaButton>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
