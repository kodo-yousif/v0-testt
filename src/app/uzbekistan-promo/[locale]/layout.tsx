import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import '@/app/globals.css';

import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getTenantById, getTenantForms } from '@/tenants/config';
import {
  toyotaBook,
  toyotaDisplay,
  toyotaText,
  toyotaType,
} from '@/fonts/toyota';
import NavigationLoader from '@/components/general/navigation-loader';
import { CMSDataProvider } from '@/contexts/cms-data-context';
import getSocialMedias from '@/lib/cms/get-social-medias';
import { getCustomWebComponentPath } from '@/lib/cms/general';
import { EnvProvider } from '@/contexts/env-context';
import { TenantProvider } from '@/contexts/tenant-context';
import { UZBEKISTAN_PROMO_DOMAIN } from '../constants';
import YandexMetrika from '../yandex-metrika';
import getPublicEnvironmentVariables from '@/app/get-public-env-variables';

export const metadata: Metadata = {
  title: 'Toyota Uzbekistan | Promo Offers',
  description:
    'Official Toyota Uzbekistan promo page showcasing special offers, featured models, and dealership contact options.',
  metadataBase: new URL(UZBEKISTAN_PROMO_DOMAIN),
  alternates: {
    canonical: UZBEKISTAN_PROMO_DOMAIN,
  },
  openGraph: {
    title: 'Toyota Uzbekistan | Promo Offers',
    description:
      'Discover Toyota Uzbekistan promotions, limited-time deals, and flagship models available at uzbekistan.toyota-centralasia.com.',
    siteName: 'Toyota Uzbekistan',
    type: 'website',
    url: UZBEKISTAN_PROMO_DOMAIN,
    locale: 'ru_RU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Toyota Uzbekistan | Promo Offers',
    description:
      'Discover Toyota Uzbekistan promotions, limited-time deals, and flagship models available at uzbekistan.toyota-centralasia.com.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tenant = getTenantById('uzbekistan-promo')!;

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return tenant.locales.map(locale => ({ locale }));
}

export default async function UzbekistanPromoLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!tenant.locales.includes(locale)) {
    notFound();
  }

  setRequestLocale(locale as 'en');

  const envConfig = getPublicEnvironmentVariables();

  const [socialMedias] = await Promise.all([
    getSocialMedias('Uzbekistan', 'ru').catch(error => {
      console.error('Failed to fetch social medias in layout:', error);
      return { 'social-links': [] };
    }),
  ]);

  return (
    <html
      lang="ru"
      data-tenant="uzbekistan-promo"
      className={[
        toyotaType.variable,
        toyotaBook.variable,
        toyotaText.variable,
        toyotaDisplay.variable,
      ].join(' ')}
    >
      <head>
        <link
          rel="preconnect"
          crossOrigin="anonymous"
          href={process.env.CACHED_STORAGE_BASE_URL}
        />
        <link
          rel="preconnect"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          crossOrigin="anonymous"
          href="https://fonts.gstatic.com"
        />
        {/* The shared theme every other tenant gets through site-layout — the
            modal forms are unstyled without it. The promo sheet only dresses
            this page's inline `.promo-form`, so both are needed. */}
        <link rel="stylesheet" href="/forms/form-themes.css" />
        <link rel="stylesheet" href="/forms/promo-form-theme.css" />
        <script
          async
          type="module"
          src={getCustomWebComponentPath('/components/general-inquiry-form.js')}
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <YandexMetrika />
        <EnvProvider config={envConfig}>
          <TenantProvider
            region={{
              regionId: tenant.regionId,
              regionName: tenant.regionName,
            }}
            forms={getTenantForms(tenant.id)}
          >
            <NextIntlClientProvider>
              <NavigationLoader />
              <CMSDataProvider socialMedias={socialMedias}>
                {children}
              </CMSDataProvider>
            </NextIntlClientProvider>
          </TenantProvider>
        </EnvProvider>
      </body>
    </html>
  );
}
