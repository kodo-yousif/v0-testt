import { Locale } from 'next-intl';
import type { CarouselCard } from '@/components/sections/sliders/card-carousel';
import { CMS_BASE_URL } from './general';
import { PhotoObject } from './types';
import type { CmsTenant } from './tenant';

type ApiHistory = {
  ID: string;
  Order: number;
  Title: string;
  Footer: string | null;
  Subtitle: string;
  Description: string | null;
  Image: PhotoObject[] | null;
  StartDate: string | null;
  EndDate: string | null;
  Tenants: CmsTenant[];
};

const fileUrl = (files: PhotoObject[] | null | undefined): string =>
  files?.[0]?.Url || '';

const mapHistory = (item: ApiHistory): CarouselCard => ({
  title: item.Title,
  subtitle: item.Subtitle,
  description: item.Description || '',
  footer: item.Footer || '',
  image: fileUrl(item.Image),
});

export default async function getHistory(
  tenant: CmsTenant,
  locale: Locale
): Promise<CarouselCard[]> {
  const url = `${CMS_BASE_URL}/website/histories?tenant=${tenant}&accept-language=${locale}`;

  try {
    const res = await fetch(url, {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'Accept-Language': locale,
      },
    });

    if (!res.ok) {
      console.error(`History request failed: ${res.status} ${res.statusText}`);
      return [];
    }

    const data = (await res.json()) as ApiHistory[];

    if (!Array.isArray(data)) {
      console.error('History response was not an array');
      return [];
    }

    return data
      .filter(item => item && item.Title && item.Subtitle)
      .map(mapHistory);
  } catch (error) {
    console.error('Error fetching history:', error);
    return [];
  }
}
