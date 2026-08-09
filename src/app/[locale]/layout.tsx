import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { LOCALES } from '@/lib/configs';

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import '../globals.css';

import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import Navigation from '@/components/navigation';
import { CMSDataProvider } from '@/contexts/cms-data-context';
import getSocialMedias from '@/lib/cms/get-social-medias';
import getCarModels from '@/lib/cms/get-car-models';
import { getCustomWebComponentPath } from '@/lib/cms/general';
import NavigationLoader from '@/components/general/navigation-loader';
import { EnvProvider } from '@/contexts/env-context';
import { TenantProvider } from '@/contexts/tenant-context';
import { getTenantForms } from '@/tenants/config';
import {
  toyotaBook,
  toyotaDisplay,
  toyotaText,
  toyotaType,
} from '@/fonts/toyota';
import YandexMetrika from './yandex-metrika';
import getPublicEnvironmentVariables from '@/app/get-public-env-variables';

export const dynamic = 'force-dynamic';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: { locale: (typeof routing)['locales'][number] };
}): Promise<Metadata> {
  const locale = (await params).locale || 'en';
  const origin = process.env.ORIGIN_URL ?? 'https://www.toyota-centralasia.com';
  const metadataBase = new URL(origin);

  const description =
    locale === 'ru'
      ? 'Официальный сайт Toyota Central Asia. Откройте для себя наши модели автомобилей, услуги и контакты.'
      : 'Official website of Toyota Central Asia. Discover our car models, services, and contact information.';

  return {
    metadataBase,
    title: {
      default: 'TCA - Toyota Central Asia',
      template: '%s | TCA',
    },
    description,
    alternates: {
      canonical: `${origin}/${locale}`,
      languages: {
        en: `${origin}/en`,
        ru: `${origin}/ru`,
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      url: `${origin}/${locale}`,
      siteName: 'Toyota Central Asia',
      title: 'TCA - Toyota Central Asia',
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title: 'TCA - Toyota Central Asia',
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return LOCALES.map(locale => ({ locale }));
}

const FORM_THEME_CSS_URL = '/forms/form-themes.css';

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const envConfig = getPublicEnvironmentVariables();

  // Fetch data with error handling - will return defaults if fetch fails
  const [carModels, socialMedias] = await Promise.all([
    getCarModels(locale).catch(error => {
      console.error('Failed to fetch car models in layout:', error);
      return { models: [], groups: [] };
    }),
    getSocialMedias('TCA', locale).catch(error => {
      console.error('Failed to fetch social medias in layout:', error);
      return { 'social-links': [] };
    }),
  ]);

  return (
    <html
      lang={locale}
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
        <link rel="stylesheet" href={FORM_THEME_CSS_URL} />
        <script
          async
          type="module"
          src={getCustomWebComponentPath('/components/general-inquiry-form.js')}
        />
        <script
          async
          type="module"
          src={getCustomWebComponentPath('/components/test-drive-form.js')}
        />
        <script
          async
          type="module"
          src={getCustomWebComponentPath('/components/ssc-lookup-form.js')}
        />
        <script
          async
          type="module"
          src={getCustomWebComponentPath('/components/general-form.js')}
        />
        {/* <script
          async
          type="module"
          src="http://localhost:3000/build/shift-components.esm.js"
        /> */}
      </head>
      <body suppressHydrationWarning className="antialiased">
        <YandexMetrika />
        <EnvProvider config={envConfig}>
          {/* The main tenant spans every market, so it has no region — the
              provider is still mounted so `useTenant()` works everywhere. */}
          <TenantProvider region={{}} forms={getTenantForms()}>
            <CMSDataProvider carModels={carModels} socialMedias={socialMedias}>
              <NextIntlClientProvider>
                <NavigationLoader />
                <Navigation />
                {children}
                <Footer />
              </NextIntlClientProvider>
            </CMSDataProvider>
          </TenantProvider>
        </EnvProvider>
      </body>
    </html>
  );
}
