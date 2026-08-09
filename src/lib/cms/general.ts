import { Locale } from 'next-intl';
import { CMS_SAS } from '../configs';
import { Photo } from './types';

export const CMS_BASE_URL = process.env.CMS_BASE_URL;

export const getImageUrl = (obj?: Photo) =>
  obj?.Photos?.[0]?.Url || obj?.MobilePhotos?.[0]?.Url || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getImageByName = (obj: any, name: string) =>
  obj?.[name]?.[0]?.Url || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getMobileImageByName = (obj: any, name: string) =>
  obj?.[`Mobile${name}`]?.[0]?.Url || obj?.[`mobile${name}`]?.[0]?.Url || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getImage = (obj?: any) =>
  obj?.Photos?.[0]?.Url || obj?.Image?.[0]?.Url || '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getMobileImage = (obj?: any) =>
  obj?.MobilePhotos?.[0]?.Url || obj?.MobileImage?.[0]?.Url || '';

export const getBlobPath = (path: string) =>
  `${process.env.STORAGE_BASE_URL}/tca-website${path}${CMS_SAS}`;

export const getCustomWebComponentPath = (component: string) =>
  `https://cdn.jsdelivr.net/npm/adp-web-components@latest/dist${component}`;

// Next's fetch cache keys on the URL, not headers — the language must be in
// the URL or both locales would share one cached response.
const withLangKey = (url: string, language: Locale) =>
  `${url}${url.includes('?') ? '&' : '?'}accept-language=${language}`;

async function fetchJson(
  baseUrl: string | undefined,
  path: string,
  language: Locale,
  headers?: Record<string, string>
) {
  if (!baseUrl) {
    console.error(`No API base URL configured for ${path}`);
    return false;
  }

  try {
    const res = await fetch(withLangKey(baseUrl + path, language), {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',

        'Accept-Language': language,
        ...headers,
      },
    });

    if (!res.ok) {
      console.error(
        `Request failed (${path}): ${res.status} ${res.statusText}`
      );
      return false;
    }

    return await res.json();
  } catch (error) {
    console.error(`Error fetching ${path}:`, error);
    return false;
  }
}

export async function fetchIdentityData(
  path: string,
  language: Locale,
  headers?: Record<string, string>
) {
  return fetchJson(process.env.IDENTITY_BASE_URL, path, language, headers);
}

export async function fetchCMSData(
  path: string,
  language: Locale,
  headers?: Record<string, string>
) {
  return fetchJson(CMS_BASE_URL, path, language, headers);
}
