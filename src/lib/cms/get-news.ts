import { Locale } from 'next-intl';

import { CMS_BASE_URL } from './general';
import { PhotoObject } from './types';
import type { CmsTenant } from './tenant';

type ApiNews = {
  ID: string;
  Order: number;
  Slug: string;
  Title: string;
  Subtitle: string | null;
  Description: string | null;
  Location: string | null;
  PublishedDate: string | null;
  DesktopCover: PhotoObject[] | null;
  MobileCover: PhotoObject[] | null;
  DesktopBanner: PhotoObject[] | null;
  MobileBanner: PhotoObject[] | null;
  CoverAlt: string | null;
  StartDate: string | null;
  EndDate: string | null;
  Tenants: CmsTenant[];
};

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  mobileImage?: string;
  bannerImage: string;
  mobileBannerImage?: string;
  imageAlt: string;
  location: string;
  publishedDate: string | null;
};

const fileUrl = (files: PhotoObject[] | null | undefined): string =>
  files?.[0]?.Url || '';

const optionalFileUrl = (
  files: PhotoObject[] | null | undefined
): string | undefined => files?.[0]?.Url || undefined;

const mapNews = (item: ApiNews): NewsItem => ({
  id: item.ID,
  slug: item.Slug,
  title: item.Title,
  subtitle: item.Subtitle || '',
  description: item.Description || '',
  image: fileUrl(item.DesktopCover) || fileUrl(item.DesktopBanner),
  mobileImage:
    optionalFileUrl(item.MobileCover) ?? optionalFileUrl(item.MobileBanner),
  bannerImage: fileUrl(item.DesktopBanner) || fileUrl(item.DesktopCover),
  mobileBannerImage:
    optionalFileUrl(item.MobileBanner) ?? optionalFileUrl(item.MobileCover),
  imageAlt: item.CoverAlt || '',
  location: item.Location || '',
  publishedDate: item.PublishedDate,
});

export type NewsType = 'Article' | 'Initiative';

export default async function getNews(
  tenant: CmsTenant,
  locale: Locale,
  type: NewsType = 'Article'
): Promise<NewsItem[]> {
  const url = `${CMS_BASE_URL}/website/news?tenant=${tenant}&type=${type}&accept-language=${locale}`;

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
        `News request failed (${type}): ${res.status} ${res.statusText}`
      );
      return [];
    }

    const data = (await res.json()) as ApiNews[];

    if (!Array.isArray(data)) {
      console.error(`News response for ${type} was not an array`);
      return [];
    }

    return data
      .filter(item => item && item.Title)
      .sort((a, b) => a.Order - b.Order)
      .map(mapNews);
  } catch (error) {
    console.error(`Error fetching news (${type}):`, error);
    return [];
  }
}
