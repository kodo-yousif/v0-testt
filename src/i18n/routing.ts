import { ALL_LOCALES } from '@/lib/configs';
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ALL_LOCALES,
  defaultLocale: 'en',
  localeDetection: true,
  localePrefix: 'always',
});
