import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import type { AbstractIntlMessages, Locale } from 'next-intl';
import { CMSDataProvider } from '@/contexts/cms-data-context';
import { EnvProvider } from '@/contexts/env-context';
import { TenantProvider } from '@/contexts/tenant-context';
import { getTenantForms } from '@/tenants/config';
import {
  DEFAULT_CAR_MODELS,
  type CarModelsData,
} from '@/lib/cms/get-car-models';
import {
  DEFAULT_SOCIAL_MEDIAS,
  type SocialMediaData,
} from '@/lib/cms/get-social-medias';
import { getCustomWebComponentPath } from '@/lib/cms/general';
import NavigationLoader from '@/components/general/navigation-loader';
import Footer, { FooterContent } from '@/components/Footer';
import TenantNavigation from '@/components/navigation/tenant-navigation';
import type { WebMenuItem } from '@/components/navigation/web-menu';
import getPublicEnvironmentVariables from '@/app/get-public-env-variables';
import {
  toyotaBook,
  toyotaDisplay,
  toyotaText,
  toyotaType,
} from '@/fonts/toyota';

const DEFAULT_FORM_SCRIPTS = [
  '/components/general-inquiry-form.js',
  '/components/test-drive-form.js',
];

export type SiteLayoutProps = {
  tenantId: string;
  locale: string;
  /** ADP region for this tenant, from `TenantConfig` — omitted on the main tenant, which spans every market. */
  regionId?: string;
  regionName?: string;
  messages: AbstractIntlMessages;
  navItems: WebMenuItem[];
  navLogoLabel: string;
  /** Tenant's locale set for the language dropdown — defaults to the shared TCA set (ru, en). */
  navLocales?: readonly Locale[];
  footerContent: FooterContent;
  getSocialMedias?: (locale: string) => Promise<SocialMediaData>;
  getCarModels?: (locale: string) => Promise<CarModelsData>;
  /** ADP web-component script paths to load — defaults to the contact-us + test-drive forms used by the shared Nav/Footer CTAs. */
  formScripts?: string[];
  children: ReactNode;
};

/**
 * The main tenant's layout shell (fonts, providers, Navigation, Footer),
 * reused by tenant sites — only nav items/locales, footer content, and the
 * social-media/car-models fetchers vary per tenant.
 */
export default async function SiteLayout({
  tenantId,
  locale,
  regionId,
  regionName,
  messages,
  navItems,
  navLogoLabel,
  navLocales,
  footerContent,
  getSocialMedias,
  getCarModels,
  formScripts = DEFAULT_FORM_SCRIPTS,
  children,
}: SiteLayoutProps) {
  const [carModels, socialMedias] = await Promise.all([
    getCarModels
      ? getCarModels(locale).catch(error => {
          console.error('Failed to fetch car models in layout:', error);
          return DEFAULT_CAR_MODELS;
        })
      : Promise.resolve(DEFAULT_CAR_MODELS),
    getSocialMedias
      ? getSocialMedias(locale).catch(error => {
          console.error('Failed to fetch social medias in layout:', error);
          return DEFAULT_SOCIAL_MEDIAS;
        })
      : Promise.resolve(DEFAULT_SOCIAL_MEDIAS),
  ]);

  const envConfig = getPublicEnvironmentVariables();

  return (
    <html
      lang={locale}
      data-tenant={tenantId}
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
        <link rel="stylesheet" href="/forms/form-themes.css" />
        {formScripts.map(src => (
          <script
            key={src}
            async
            type="module"
            src={getCustomWebComponentPath(src)}
          />
        ))}
      </head>
      <body suppressHydrationWarning className="antialiased">
        <EnvProvider config={envConfig}>
          <TenantProvider
            region={{ regionId, regionName }}
            forms={getTenantForms(tenantId)}
          >
            <CMSDataProvider carModels={carModels} socialMedias={socialMedias}>
              <NextIntlClientProvider
                locale={locale as Locale}
                messages={messages}
              >
                <NavigationLoader />
                <TenantNavigation
                  locale={locale as Locale}
                  items={navItems}
                  locales={navLocales}
                  logoLabel={navLogoLabel}
                />
                {children}
                <Footer content={footerContent} />
              </NextIntlClientProvider>
            </CMSDataProvider>
          </TenantProvider>
        </EnvProvider>
      </body>
    </html>
  );
}
