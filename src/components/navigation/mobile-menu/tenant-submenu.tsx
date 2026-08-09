'use client';

import { useEffect, useState } from 'react';
import NavigationLink from '@/components/general/navigation-link';
import ToyotaDropdown from '@/components/general/toyota-dropdown';
import { usePathname } from '@/i18n/navigation';
import type { MobileMenuItem } from '.';

type Props = {
  item: MobileMenuItem;
  /** Whether the burger menu itself is open — collapses the submenu when it closes. */
  menuOpened: boolean;
  onNavigate: () => void;
};

/**
 * A tenant burger-menu entry that expands into a nested list (e.g. Dealers →
 * one link per dealer), using the same connector-line treatment as the main
 * tenant's About submenu.
 */
export default function TenantSubmenu({ item, menuOpened, onNavigate }: Props) {
  const path = usePathname();
  const [isOpened, setIsOpened] = useState(false);

  const children = item.children ?? [];

  useEffect(() => {
    if (!menuOpened) setIsOpened(false);
  }, [menuOpened]);

  return (
    <ToyotaDropdown
      relative
      triggerOnClick
      closeOnWindowScroll
      closeOnOutsideClick={false}
      externalState={isOpened}
      setExternalState={setIsOpened}
      trigger={opened => (
        <NavigationLink
          href="#"
          text={item.text}
          isActive={opened}
          className="h-30px w-fit px-0 py-0 transition-none! data-[active='true']:font-normal! data-[active='true']:text-white! [&_.belt]:hidden!"
        />
      )}
      dropdown={
        <div className="relative flex flex-col pt-2">
          <div className="absolute top-0 left-1.5 h-[calc(100%-19px)] w-px bg-[#9c9c9c]" />
          <div className="flex flex-col gap-2 **:text-[16px]!">
            {children.map(child => (
              <div
                key={child.href}
                className="relative ms-5 flex h-10 items-center"
              >
                <NavigationLink
                  text={child.text}
                  href={child.href}
                  onClick={onNavigate}
                  isActive={path === child.href}
                  className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
                />
                <div className="absolute -left-3.5 h-px w-2 bg-[#9c9c9c]" />
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}
