import { getRequestConfig } from 'next-intl/server';
import { LOCALES } from '@/lib/configs';

/**
 * Default-tenant messages only. Tenant trees (uzbekistan/turkmenistan/
 * tajikistan) load their messages statically via src/i18n/tenant-messages.ts —
 * resolving them here
 * would require reading the `x-tenant-id` request header, which opts every
 * route out of static generation.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;

  const locale = LOCALES.includes(requested as (typeof LOCALES)[number])
    ? (requested as (typeof LOCALES)[number])
    : 'en';

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
