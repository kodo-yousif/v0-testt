import { Locale } from 'next-intl';

import type { MarqueeCard } from '@/components/sections/sliders/marquee-gallery';
import type { CtaData } from '@/components/sections/components/cta-button';
import type { PromoVideoItem } from '@/components/sections/sliders/promo-video-slider';
import { CMS_BASE_URL } from './general';
import { PhotoObject } from './types';
import type { CmsTenant } from './tenant';

export type GalleryType =
  | 'Heritage'
  | 'HeroSlider'
  | 'PromoVideo'
  | 'Culture'
  | 'Training'
  | 'Events'
  | 'Hybrid';

export type ImageOrientation = 'Landscape' | 'Portrait' | 'Square';

type ApiImageGalleryData = {
  Title: string | null;
  Description: string | null;
};

/** One home-page banner slide. Every text field arrives already resolved to the requested language. */
type ApiHeroSliderData = {
  Title: string | null;
  Description: string | null;
  CTA: ApiCta | null;
};

type ApiCta = {
  Text: string;
  Action:
    | 'URL'
    | 'Tab'
    | 'ContactUs'
    | 'LearnMore'
    | 'RequestQuote'
    | 'TestDrive'
    | 'ContactDealer'
    | null;
  ActionURL: string | null;
  ModalTitle: string | null;
  ModalButtonText: string | null;
};

type ApiPromoVideoData = {
  Wordmark: string | null;
  Title: string | null;
  Description: string | null;
  Caption: string | null;
  VideoURL: string | null;
};

type ApiGalleryData =
  ApiImageGalleryData | ApiHeroSliderData | ApiPromoVideoData;

/**
 * Every record carries its photo on the envelope; `Data` holds only that type's copy. The
 * split matters on the CMS side — a list grid is projected in SQL and cannot reach inside a
 * JSON payload to show a thumbnail.
 */
type ApiGalleryEntry<T extends ApiGalleryData = ApiGalleryData> = {
  ID: string;
  Order: number;
  Type: GalleryType;
  Orientation: ImageOrientation | null;
  Image: PhotoObject[] | null;
  MobileImage: PhotoObject[] | null;
  ImageAlt: string | null;
  Data: (T & { $type: GalleryType }) | null;
  StartDate: string | null;
  EndDate: string | null;
  Tenants: CmsTenant[];
};

const fileUrl = (files: PhotoObject[] | null | undefined): string =>
  files?.[0]?.Url || '';

async function fetchGallery<T extends ApiGalleryData>(
  type: GalleryType,
  tenant: CmsTenant,
  locale: Locale
): Promise<ApiGalleryEntry<T>[]> {
  const url = `${CMS_BASE_URL}/website/galleries?type=${type}&tenant=${tenant}&accept-language=${locale}`;

  const res = await fetch(url, {
    cache: 'no-store',
    headers: {
      Accept: 'application/json',
      'Accept-Language': locale,
    },
  });

  if (!res.ok) {
    console.error(
      `Gallery request failed (${type}): ${res.status} ${res.statusText}`
    );
    return [];
  }

  const data = await res.json();

  if (!Array.isArray(data)) {
    console.error(`Gallery response for ${type} was not an array`);
    return [];
  }

  return data as ApiGalleryEntry<T>[];
}

/** Lowest `Order` first. Every gallery is position-sensitive, so this is never left to chance. */
const byOrder = <T extends { Order: number }>(entries: T[]): T[] =>
  [...entries].sort((a, b) => a.Order - b.Order);

export default async function getMarqueeGallery(
  tenant: CmsTenant,
  locale: Locale
): Promise<MarqueeCard[]> {
  try {
    const data = await fetchGallery<ApiImageGalleryData>(
      'Heritage',
      tenant,
      locale
    );

    return byOrder(data)
      .filter(entry => entry?.Data?.Description)
      .map(entry => ({
        title: entry.Data!.Title || '',
        description: entry.Data!.Description!,
        image: fileUrl(entry.Image),
      }));
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return [];
  }
}

/**
 * A plain image gallery, split by orientation.
 *
 * The section components take landscape, square and portrait sets separately, and several of
 * them are position-sensitive — the vacancies grid seeds a deterministic shuffle off the
 * concatenated arrays, so a photo arriving in the wrong slot reshuffles the whole layout even
 * though every image is still present. Sorting by `Order` inside each orientation reproduces
 * the sequence the page was designed around.
 */
export type OrientedImages = {
  landscape: string[];
  square: string[];
  portrait: string[];
};

export async function getImageGallery(
  type: Extract<GalleryType, 'Culture' | 'Training' | 'Events' | 'Hybrid'>,
  tenant: CmsTenant,
  locale: Locale
): Promise<OrientedImages> {
  const empty: OrientedImages = { landscape: [], square: [], portrait: [] };

  try {
    const data = await fetchGallery<ApiImageGalleryData>(type, tenant, locale);

    const pick = (orientation: ImageOrientation) =>
      byOrder(data)
        .filter(entry => entry?.Orientation === orientation)
        .map(entry => fileUrl(entry.Image))
        .filter(Boolean);

    return {
      landscape: pick('Landscape'),
      square: pick('Square'),
      portrait: pick('Portrait'),
    };
  } catch (error) {
    console.error(`Error fetching ${type} gallery:`, error);
    return empty;
  }
}

/**
 * One home-page banner slide, normalised into the shape the banner sections consume.
 * `cta` is already bridged to `ActionButton`'s discriminated union.
 */
export type HeroSlideRecord = {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  cta: CtaData;
};

/**
 * The CMS names its actions after the enum; the sections speak `ActionButton`'s lowercase
 * union. `Tab` only means something inside the retired page builder and has no button to
 * render here, so it degrades to a plain link like every other unmapped action.
 */
const CTA_ACTIONS: Record<string, CtaData['action']> = {
  URL: 'url',
  ContactUs: 'contactUs',
  TestDrive: 'testDrive',
  RequestQuote: 'consultation',
  LearnMore: 'consultation',
  ContactDealer: 'contactUs',
};

function mapCta(cta: ApiCta | null): CtaData {
  const action = (cta?.Action && CTA_ACTIONS[cta.Action]) || 'url';

  return {
    action,
    text: cta?.Text || '',
    url: cta?.ActionURL || '#',
    modalTitle: cta?.ModalTitle || undefined,
    modalButtonText: cta?.ModalButtonText || undefined,
  };
}

/**
 * The banner slides for one site, in the order the CMS gives them.
 *
 * Returns an empty list on any failure — the hero is the first thing above the fold on a
 * prerendered page, so callers fall back to their own content rather than ship a blank
 * screen when the CMS is unreachable at build time.
 */
export async function getHeroSlides(
  tenant: CmsTenant,
  locale: Locale
): Promise<HeroSlideRecord[]> {
  try {
    const data = await fetchGallery<ApiHeroSliderData>(
      'HeroSlider',
      tenant,
      locale
    );

    return byOrder(data)
      .filter(entry => fileUrl(entry.Image))
      .map(entry => ({
        title: entry.Data?.Title || '',
        description: entry.Data?.Description || '',
        image: fileUrl(entry.Image),
        mobileImage: fileUrl(entry.MobileImage) || fileUrl(entry.Image),
        imageAlt: entry.ImageAlt || '',
        cta: mapCta(entry.Data?.CTA ?? null),
      }));
  } catch (error) {
    console.error('Error fetching hero slides:', error);
    return [];
  }
}

export async function getPromoVideoSlides(
  tenant: CmsTenant,
  locale: Locale
): Promise<PromoVideoItem[]> {
  try {
    const data = await fetchGallery<ApiPromoVideoData>(
      'PromoVideo',
      tenant,
      locale
    );

    return byOrder(data)
      .filter(entry => entry?.Data?.VideoURL || fileUrl(entry.Image))
      .map(entry => ({
        modelWordmark: entry.Data?.Wordmark || '',
        heading: entry.Data?.Title || '',
        description: entry.Data?.Description || '',
        caption: entry.Data?.Caption || '',
        videoUrl: entry.Data?.VideoURL || undefined,
        posterImage: fileUrl(entry.Image),
        mobilePosterImage: fileUrl(entry.MobileImage) || undefined,
      }));
  } catch (error) {
    console.error('Error fetching promo video slides:', error);
    return [];
  }
}
