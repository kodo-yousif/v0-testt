import { notFound, redirect } from 'next/navigation';
import type { Locale } from 'next-intl';
import { getDealerCompanies } from '@/lib/cms/get-dealers';
import { getTenantById } from '@/tenants/config';
import type { LocalePageProps } from '@/types/page';

const tenant = getTenantById('turkmenistan')!;

/**
 * There is no country-level dealers page — the site is dealer-based, so /dealers
 * hands off to the first dealer Identity lists for the region (the same order
 * the nav's Dealers submenu uses). Kept so the footer link and any existing
 * /dealers URL still resolve instead of 404ing.
 */
export default async function TurkmenistanDealersPage({
  params,
}: LocalePageProps) {
  const { locale } = await params;

  const [first] = await getDealerCompanies(locale as Locale, tenant.regionId);

  if (!first) notFound();

  redirect(`/${locale}/dealers/${first.slug}`);
}
