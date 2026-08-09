import { Locale } from 'next-intl';
import { fetchCMSData } from './general';
import { PhotoObject } from './types';
import type { CmsTenant } from './tenant';

export type SocialMediaData = {
  'social-links': SocialLink[];
};

type SocialLink = {
  url: string;
  name: string;
  image: string;
  blackImage: string;
  whiteImage: string;
};

type ApiSocialItem = {
  Name: string;
  Url: string;
  Icon: PhotoObject[];
};

export const DEFAULT_SOCIAL_MEDIAS: SocialMediaData = { 'social-links': [] };

export function mapSocialLinks(apiData: ApiSocialItem[]): SocialLink[] {
  return apiData.map(item => {
    return {
      name: item.Name,
      url: item.Url,
      image: item.Icon[0] && item.Icon[0] ? item.Icon[0]?.Url || '' : '',
      blackImage: item.Icon[1] && item.Icon[1] ? item.Icon[1]?.Url || '' : '',
      whiteImage: item.Icon[2] && item.Icon[2] ? item.Icon[2]?.Url || '' : '',
    };
  });
}

export default async function getSocialMedias(
  tenant: CmsTenant,
  locale: Locale
): Promise<SocialMediaData> {
  try {
    const apiData = await fetchCMSData(
      `/website/social-media?tenant=${tenant}`,
      locale
    );

    if (!Array.isArray(apiData)) {
      console.warn('Invalid social medias data format: expected an array');
      return DEFAULT_SOCIAL_MEDIAS;
    }

    const data: SocialMediaData = {
      'social-links': mapSocialLinks(apiData as ApiSocialItem[]),
    };

    // Validate data structure
    if (!data || typeof data !== 'object') {
      console.warn('Invalid social medias data format: expected object');
      return DEFAULT_SOCIAL_MEDIAS;
    }

    // Ensure social-links is an array
    if (!Array.isArray(data['social-links'])) {
      console.warn(
        'Invalid social medias data format: social-links should be an array'
      );
      return DEFAULT_SOCIAL_MEDIAS;
    }

    // Validate each social link has required fields
    const validLinks = data['social-links'].filter(
      (link: unknown) =>
        link &&
        typeof link === 'object' &&
        'url' in link &&
        'name' in link &&
        'image' in link &&
        'blackImage' in link &&
        'whiteImage' in link &&
        typeof (link as { url: unknown }).url === 'string' &&
        typeof (link as { name: unknown }).name === 'string' &&
        typeof (link as { image: unknown }).image === 'string' &&
        typeof (link as { blackImage: unknown }).blackImage === 'string' &&
        typeof (link as { whiteImage: unknown }).whiteImage === 'string'
    );

    return {
      'social-links': validLinks,
    };
  } catch (error) {
    console.error('Error fetching social medias:', error);
    return DEFAULT_SOCIAL_MEDIAS;
  }
}
