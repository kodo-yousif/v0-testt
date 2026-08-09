import WebMenu from './web-menu';
import { getLocale } from 'next-intl/server';
import WebLanguageDropdown from './web-language-dropdown';
import MobileMenu from './mobile-menu';
import NavigationLogo from './navigation-logo';
import StickyNavbar from './sticky-navbar';

export default async function Navigation() {
  const locale = await getLocale();

  return (
    <nav className="absolute top-0 left-0 z-50 w-full pt-[30px] text-white xl:pt-15">
      <div className="standard-padding container flex w-full items-center justify-between">
        <NavigationLogo />
        <WebMenu />
        <WebLanguageDropdown locale={locale} />
        <MobileMenu locale={locale} />
      </div>

      <StickyNavbar>
        <div className="standard-padding container flex w-full items-center justify-between">
          <NavigationLogo />
          <WebMenu />
          <WebLanguageDropdown locale={locale} />
          <MobileMenu locale={locale} />
        </div>
      </StickyNavbar>
    </nav>
  );
}
