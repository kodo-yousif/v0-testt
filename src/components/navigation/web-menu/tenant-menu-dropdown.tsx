'use client';

import { useState } from 'react';
import { TriangleIcon } from 'lucide-react';
import NavigationLink from '@/components/general/navigation-link';
import ToyotaDropdown from '@/components/general/toyota-dropdown';
import { useBlackNavigation } from '@/store/use-black-navigation';
import { usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { WebMenuItem } from '.';

/**
 * A tenant nav entry that opens a submenu instead of navigating (e.g. Dealers →
 * one link per dealer). Same panel as the main tenant's About dropdown.
 */
export default function TenantMenuDropdown({ item }: { item: WebMenuItem }) {
  const path = usePathname();
  const [isOpened, setIsOpened] = useState(false);
  const { isBlackNavigation } = useBlackNavigation();

  const children = item.children ?? [];

  const isChildActive = (child: (typeof children)[number]) =>
    child.href === path;

  return (
    <ToyotaDropdown
      gap={0}
      triggerOnClick
      className="group"
      closeOnWindowScroll
      position="bottom-start"
      externalState={isOpened}
      setExternalState={setIsOpened}
      trigger={
        <NavigationLink
          href="#"
          isActive={isOpened || children.some(isChildActive)}
          className={cn('flex items-center text-[15px] xl:text-[17px]', {
            'text-black': isBlackNavigation(),
          })}
        >
          {item.text}
          <TriangleIcon
            aria-hidden="true"
            className={cn(
              "relative top-[3px] ms-2 size-[11px] shrink-0 rotate-180 fill-white transition delay-0! duration-500 group-data-[active='true']:rotate-0",
              { 'fill-black': isBlackNavigation() }
            )}
          />
        </NavigationLink>
      }
      dropdown={
        <div className="bg-card-gradient flex w-full flex-col gap-4 ps-4 pe-[70px] pt-4 pb-5 shadow-[-4.5px_8.1px_14.04px_0_rgba(0,0,0,0.2)]!">
          {children.map(child => (
            <NavigationLink
              key={child.href}
              text={child.text}
              href={child.href}
              isActive={isChildActive(child)}
              onClick={() => setIsOpened(false)}
              className="flex items-center text-[15px] whitespace-nowrap text-[#9c9c9c] hover:text-white data-[active='true']:text-white xl:text-[17px]"
            />
          ))}
        </div>
      }
    />
  );
}
