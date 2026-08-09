import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import {
  DEFAULT_DOMAIN,
  TENANTS,
  getTenantByHost,
  getTenantById,
} from '@/tenants/config';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();
  const host =
    headersList.get('x-forwarded-host') || headersList.get('host') || '';

  const tenant = process.env.TENANT
    ? getTenantById(process.env.TENANT)
    : getTenantByHost(host);

  const rules = [{ userAgent: '*', allow: '/' }];

  if (tenant) {
    return { rules, sitemap: [`${tenant.domain}/sitemap.xml`] };
  }

  const origin = process.env.ORIGIN_URL ?? DEFAULT_DOMAIN;

  return {
    rules,
    sitemap: [
      `${origin}/sitemap.xml`,
      ...TENANTS.map(t => `${t.domain}/sitemap.xml`),
    ],
  };
}
