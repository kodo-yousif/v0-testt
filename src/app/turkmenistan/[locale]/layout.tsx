import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from 'next-intl';
import { getDealerCompanies } from '@/lib/cms/get-dealers';
import { getTenantById } from '@/tenants/config';
import { getTenantMessages, getTenantTranslator } from '@/i18n/tenant-messages';
import getSocialMedias from '@/lib/cms/get-social-medias';
import SiteLayout from '@/components/site-layout';
import { getTurkmenistanFooterContent } from '../components/footer-content';
import { getTenantModels, modelHref } from '@/lib/cms/get-tenant-models';
import '@/app/globals.css';

const tenant = getTenantById('turkmenistan')!;

/** Only finished pages are linked — the rest stay commented until they ship. */
const NAV_KEYS = [
  { key: 'home', href: '/' },
  { key: 'models', href: '/models' },
  { key: 'service', href: '/service' },
  { key: 'financing', href: '/financing' },
  { key: 'promotions', href: '/promotions' },
  { key: 'about', href: '/about' },
  { key: 'dealers', href: '/dealers' },
  { key: 'support', href: '/support' },
] as const;

/**
 * The shared default only covers the Nav/Footer CTAs; `/service` also embeds
 * the ADP SSC-lookup web component, which never upgrades without its script.
 */
const FORM_SCRIPTS = [
  '/components/general-inquiry-form.js',
  '/components/test-drive-form.js',
  '/components/ssc-lookup-form.js',
];

export const dynamic = 'force-dynamic';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const descriptions: Record<string, string> = {
    ru: 'Официальный сайт Toyota Turkmenistan.',
    en: 'Official website of Toyota Turkmenistan.',
  };

  return {
    title: {
      default: 'Toyota Turkmenistan',
      template: '%s | Toyota Turkmenistan',
    },
    description: descriptions[locale] || descriptions.ru,
    openGraph: {
      type: 'website',
      siteName: 'Toyota Turkmenistan',
      title: 'Toyota Turkmenistan',
    },
  };
}

export function generateStaticParams() {
  return tenant.locales.map(locale => ({ locale }));
}

export default async function TurkmenistanLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!tenant.locales.includes(locale)) {
    notFound();
  }

  setRequestLocale(locale as 'ru');

  const tNav = getTenantTranslator('turkmenistan', locale, 'Nav');

  // There is no country-level dealers page — the site is dealer-based, so the
  // Dealers entry opens a submenu built from the companies Identity lists for
  // this region, and each one owns a `/dealers/<slug>` page. A market with a
  // single dealer therefore shows exactly one child.
  const dealers = await getDealerCompanies(locale as Locale, tenant.regionId);
  const dealerChildren = dealers.map(dealer => ({
    text: dealer.name,
    href: `/dealers/${dealer.slug}`,
  }));

  const models = await getTenantModels('turkmenistan', locale);
  const modelChildren = models.map(model => ({
    text: model.name,
    href: modelHref(model),
    image: model.icon?.[0]?.Url ?? model.image?.[0]?.Url,
    imageAlt: model.name,
    category: model.category,
  }));

  const navItems = NAV_KEYS.map(item => ({
    text: tNav(item.key),
    href: item.href,
    ...(item.key === 'models' && modelChildren.length > 0
      ? { layout: 'models' as const, children: modelChildren }
      : {}),
    ...(item.key === 'dealers' && dealerChildren.length > 0
      ? { children: dealerChildren }
      : {}),
  }));

  return (
    <SiteLayout
      tenantId="turkmenistan"
      locale={locale}
      regionId={tenant.regionId}
      regionName={tenant.regionName}
      messages={getTenantMessages('turkmenistan', locale)}
      navItems={navItems}
      navLogoLabel="Toyota Turkmenistan home"
      formScripts={FORM_SCRIPTS}
      footerContent={getTurkmenistanFooterContent(locale)}
      getSocialMedias={l => getSocialMedias('Turkmenistan', l as 'ru')}
    >
      {children}
    </SiteLayout>
  );
}
