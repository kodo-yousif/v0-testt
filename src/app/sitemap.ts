import { MetadataRoute } from 'next';
import type { Locale } from 'next-intl';
import { LOCALES } from '@/lib/configs';
import { getDealerCompanies } from '@/lib/cms/get-dealers';
import { getTenantModels } from '@/lib/cms/get-tenant-models';
import { headers } from 'next/headers';
import {
  DEFAULT_DOMAIN,
  getTenantByHost,
  getTenantById,
} from '@/tenants/config';

const MAIN_DOMAIN = DEFAULT_DOMAIN;

const PAGES = [
  'hev',
  'legal-information',
  'sarii',
  'history',
  'local',
  'our-life',
  'contacts',
  'vacancies',
  'models',
  'dealers',
] as const;

/**
 * Per-tenant page registry — the tenant counterpart of `PAGES` above. Keys are
 * tenant ids from `src/tenants/config.ts`; `pages` lists the routes below the
 * home page. `localePrefixed: false` emits the bare tenant domain only, for a
 * single-locale tenant whose layout declares that as its canonical.
 * `dealerPages` appends one `/dealers/<slug>` per dealer company Identity lists
 * for the tenant's region — that set is data, not a route the repo can list.
 *
 * Add a page here whenever you add a route under `src/app/<tenant>/[locale]/`.
 */
const TENANT_SITEMAPS: Record<
  string,
  {
    pages: readonly string[];
    localePrefixed: boolean;
    dealerPages?: boolean;
    modelPages?: boolean;
  }
> = {
  uzbekistan: {
    pages: [
      'about',
      'service',
      'financing',
      'promotions',
      'support',
      'dealers',
      'legal-information',
    ],
    localePrefixed: true,
    dealerPages: true,
    modelPages: true,
  },
  'uzbekistan-promo': { pages: [], localePrefixed: false },
  turkmenistan: {
    pages: [
      'about',
      'service',
      'financing',
      'promotions',
      'support',
      'dealers',
      'legal-information',
    ],
    localePrefixed: true,
    dealerPages: true,
    modelPages: true,
  },
  tajikistan: {
    pages: [
      'about',
      'service',
      'financing',
      'promotions',
      'support',
      'dealers',
      'legal-information',
    ],
    localePrefixed: true,
    dealerPages: true,
    modelPages: true,
  },
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();
  const host =
    headersList.get('x-forwarded-host') || headersList.get('host') || '';

  // `TENANT` pins the whole server to one tenant; otherwise resolve by host.
  const tenant = process.env.TENANT
    ? getTenantById(process.env.TENANT)
    : getTenantByHost(host);

  const now = new Date();

  if (tenant) {
    const config = TENANT_SITEMAPS[tenant.id];
    const entries: MetadataRoute.Sitemap = [];

    if (!config?.localePrefixed) {
      entries.push({
        url: tenant.domain,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 1.0,
      });
      return entries;
    }

    for (const locale of tenant.locales) {
      entries.push({
        url: `${tenant.domain}/${locale}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 1.0,
      });

      const dealerPages = config.dealerPages
        ? (await getDealerCompanies(locale as Locale, tenant.regionId)).map(
            dealer => `dealers/${dealer.slug}`
          )
        : [];

      const modelPages = config.modelPages
        ? (await getTenantModels(tenant.id, locale)).map(
            model => `models/${model.slug}`
          )
        : [];

      for (const page of [...config.pages, ...modelPages, ...dealerPages]) {
        entries.push({
          url: `${tenant.domain}/${locale}/${page}`,
          lastModified: now,
          changeFrequency: 'weekly',
          priority: 0.8,
        });
      }
    }

    return entries;
  }

  const origin = process.env.ORIGIN_URL ?? MAIN_DOMAIN;

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    entries.push({
      url: `${origin}/${locale}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    });

    for (const page of PAGES) {
      entries.push({
        url: `${origin}/${locale}/${page}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  }

  return entries;
}
