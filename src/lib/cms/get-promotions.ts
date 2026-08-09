import { Locale } from 'next-intl';
import { Promotion } from '@/types/promotion';
import { CMS_BASE_URL } from './general';
import { PhotoObject } from './types';

export type PromotionTenant =
  'TCA' | 'Uzbekistan' | 'Tajikistan' | 'Turkmenistan';

type ApiPromotion = {
  ID: string;
  Order: number;
  Slug: string;
  Featured: boolean;
  Title: string;
  Category: string | null;
  Ribbon: string | null;
  Summary: string | null;
  DesktopCover: PhotoObject[] | null;
  MobileCover: PhotoObject[] | null;
  CoverAlt: string | null;
  BannerTitle: string | null;
  BannerDescription: string | null;
  BannerButtonText: string | null;
  DesktopBanner: PhotoObject[] | null;
  MobileBanner: PhotoObject[] | null;
  BannerAlt: string | null;
  DetailTitle: string | null;
  DetailImage: PhotoObject[] | null;
  Body: string | null;
  StartDate: string | null;
  EndDate: string | null;
  Tenants: PromotionTenant[];
};

const fileUrl = (files: PhotoObject[] | null | undefined): string =>
  files?.[0]?.Url || '';

const optionalFileUrl = (
  files: PhotoObject[] | null | undefined
): string | undefined => files?.[0]?.Url || undefined;

function mapPromotion(item: ApiPromotion, linkText: string): Promotion {
  const bannerImage = fileUrl(item.DesktopBanner);
  const hero =
    item.Featured && item.BannerTitle && bannerImage
      ? {
          title: item.BannerTitle,
          description: item.BannerDescription || '',
          buttonText: item.BannerButtonText || '',
          image: bannerImage,
          mobileImage: optionalFileUrl(item.MobileBanner),
          imageAlt: item.BannerAlt || '',
        }
      : undefined;

  return {
    slug: item.Slug,
    featured: Boolean(hero),
    category: item.Category || '',
    ribbon: item.Ribbon || '',
    title: item.Title,
    summary: item.Summary || '',
    linkText,
    image: fileUrl(item.DesktopCover),
    mobileImage: optionalFileUrl(item.MobileCover),
    imageAlt: item.CoverAlt || '',
    hero,
    dialog: {
      title: item.DetailTitle || '',
      image: optionalFileUrl(item.DetailImage),
      body: item.Body || '',
    },
  };
}

export default async function getPromotions(
  tenant: PromotionTenant,
  locale: Locale,
  linkText: string
): Promise<Promotion[]> {
  const url = `${CMS_BASE_URL}/website/promotions?tenant=${tenant}&accept-language=${locale}`;

  try {
    const res = await fetch(url, {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'Accept-Language': locale,
      },
    });

    if (!res.ok) {
      console.error(
        `Promotions request failed: ${res.status} ${res.statusText}`
      );
      return [];
    }

    const data = (await res.json()) as ApiPromotion[];

    if (!Array.isArray(data)) {
      console.error('Promotions response was not an array');
      return [];
    }

    return data
      .filter(item => item && item.Slug && item.Title)
      .map(item => mapPromotion(item, linkText));
  } catch (error) {
    console.error('Error fetching promotions:', error);
    return [];
  }
}
