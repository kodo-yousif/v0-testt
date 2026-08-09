'use client';

import { Locale } from 'next-intl';
import NavigationLogo from './navigation-logo';
import WebMenu, { WebMenuItem } from './web-menu';
import WebLanguageDropdown from './web-language-dropdown';
import MobileMenu from './mobile-menu';
import StickyNavbar from './sticky-navbar';

export type TenantNavigationProps = {
  locale: Locale;
  /** Flat link list — tenant sites don't get the CMS-driven mega-menus. */
  items: WebMenuItem[];
  /** Overrides the default TCA locale set — for tenant sites with a different locale list. */
  locales?: readonly Locale[];
  logoHref?: string;
  logoLabel: string;
};

/** Same nav shell/UI as the main tenant's Navigation — only items, locales, and the logo link/label vary per tenant. */
export default function TenantNavigation({
  locale,
  items,
  locales,
  logoHref = '/',
  logoLabel,
}: TenantNavigationProps) {
  return (
    <nav className="absolute top-0 left-0 z-50 w-full pt-[30px] text-white xl:pt-15">
      <div className="standard-padding container flex w-full items-center justify-between">
        <NavigationLogo href={logoHref} label={logoLabel} />
        <WebMenu items={items} />
        <WebLanguageDropdown locale={locale} locales={locales} />
        <MobileMenu locale={locale} items={items} locales={locales} />
      </div>

      <StickyNavbar>
        <div className="standard-padding container flex w-full items-center justify-between">
          <NavigationLogo href={logoHref} label={logoLabel} />
          <WebMenu items={items} />
          <WebLanguageDropdown locale={locale} locales={locales} />
          <MobileMenu locale={locale} items={items} locales={locales} />
        </div>
      </StickyNavbar>
    </nav>
  );
}
