'use client';

import NavigationLink from '@/components/general/navigation-link';
import { usePathname } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useBlackNavigation } from '@/store/use-black-navigation';
import { cn } from '@/lib/utils';
import { TriangleIcon } from 'lucide-react';
import ToyotaDropdown from '@/components/general/toyota-dropdown';
import { Suspense, useState } from 'react';
import CarModelsDropdown from './car-models-dropdown';
import TenantMenuDropdown from './tenant-menu-dropdown';
import ModelsMegaMenu from './models-mega-menu';
import { paths } from '@/store/static-variables';
import { useCarModels } from '@/contexts/cms-data-context';

export type WebMenuChild = {
  text: string;
  href: string;
  image?: string;
  imageAlt?: string;
  category?: string;
};

export type WebMenuItem = {
  text: string;
  href: string;
  children?: WebMenuChild[];
  layout?: 'list' | 'models';
};

type WebMenuProps = {
  /** Overrides the default TCA link/dropdown structure with a flat link list — for tenant sites without the CMS-driven mega-menus. */
  items?: WebMenuItem[];
};

export default function WebMenu({ items }: WebMenuProps) {
  const carModels = useCarModels();

  const path = usePathname();

  const t = useTranslations('Nav');

  const { isBlackNavigation } = useBlackNavigation();

  const [isAboutOpened, setIsAboutOpened] = useState(false);
  const [isModelsOpened, setIsModelsOpened] = useState(false);

  if (items) {
    return (
      <div className="flex h-0 w-0 items-center justify-center">
        <div className="hidden h-auto max-h-screen w-screen max-w-[calc(100dvw-200px)] shrink-0 justify-center gap-5 lg:flex xl:gap-[47px]">
          {items.map(item =>
            item.children?.length ? (
              item.layout === 'models' ? (
                <ModelsMegaMenu key={item.href} item={item} />
              ) : (
                <TenantMenuDropdown key={item.href} item={item} />
              )
            ) : (
              <NavigationLink
                key={item.href}
                text={item.text}
                href={item.href}
                isActive={path === item.href}
                className={cn('text-[15px] xl:text-[17px]', {
                  'text-black': isBlackNavigation(),
                })}
              />
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-0 w-0 items-center justify-center">
      <div className="hidden h-auto max-h-screen w-screen max-w-[calc(100dvw-200px)] shrink-0 justify-center gap-5 lg:flex xl:gap-[47px]">
        <NavigationLink
          text={t('home')}
          href={paths.home}
          className={cn('text-[15px] xl:text-[17px]', {
            'text-black': isBlackNavigation(),
          })}
          isActive={path === paths.home}
        />

        <ToyotaDropdown
          gap={0}
          triggerOnClick
          className="group"
          closeOnWindowScroll
          position="bottom-start"
          externalState={isAboutOpened}
          setExternalState={setIsAboutOpened}
          trigger={
            <NavigationLink
              href="#"
              isActive={
                [
                  paths.local,
                  paths.ourLife,
                  paths.history,
                  paths.vacancies,
                ].includes(path) || isAboutOpened
              }
              className={cn('flex items-center text-[15px] xl:text-[17px]', {
                'text-black': isBlackNavigation(),
              })}
            >
              {t('about')}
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
              <NavigationLink
                text={t('history')}
                href={paths.history}
                isActive={paths.history === path}
                onClick={() => setIsAboutOpened(false)}
                className="flex items-center text-[15px] whitespace-nowrap text-[#9c9c9c] hover:text-white data-[active='true']:text-white xl:text-[17px]"
              />
              <NavigationLink
                text={t('ourLife')}
                href={paths.ourLife}
                isActive={paths.ourLife === path}
                onClick={() => setIsAboutOpened(false)}
                className="flex items-center text-[15px] whitespace-nowrap text-[#9c9c9c] hover:text-white data-[active='true']:text-white xl:text-[17px]"
              />
              <NavigationLink
                text={t('vacancies')}
                href={paths.vacancies}
                isActive={paths.vacancies === path}
                onClick={() => setIsAboutOpened(false)}
                className="flex items-center text-[15px] whitespace-nowrap text-[#9c9c9c] hover:text-white data-[active='true']:text-white xl:text-[17px]"
              />
              <NavigationLink
                text={t('local')}
                href={paths.local}
                isActive={paths.local === path}
                onClick={() => setIsAboutOpened(false)}
                className="flex items-center text-[15px] whitespace-nowrap text-[#9c9c9c] hover:text-white data-[active='true']:text-white xl:text-[17px]"
              />
            </div>
          }
        />

        <ToyotaDropdown
          gap={0}
          triggerOnClick
          className="group"
          closeOnWindowScroll
          externalState={isModelsOpened}
          position="bottom-window-centered"
          setExternalState={setIsModelsOpened}
          trigger={
            <NavigationLink
              href="#"
              isActive={paths.models === path || isModelsOpened}
              className={cn('flex items-center text-[15px] xl:text-[17px]', {
                'text-black': isBlackNavigation(),
              })}
            >
              {t('models')}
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
            <Suspense fallback={<div />}>
              <CarModelsDropdown
                onClick={() => setIsModelsOpened(false)}
                models={carModels?.models || []}
              />
            </Suspense>
          }
        />

        <NavigationLink
          text={t('aboutHev')}
          href={paths.hev}
          isActive={path === paths.hev}
          className={cn('text-[15px] xl:text-[17px]', {
            'text-black': isBlackNavigation(),
          })}
        />

        <NavigationLink
          text={t('dealers')}
          href={paths.dealers}
          isActive={path === paths.dealers}
          className={cn('text-[15px] xl:text-[17px]', {
            'text-black': isBlackNavigation(),
          })}
        />

        <NavigationLink
          href={paths.sarii}
          text={t('Service Campaign')}
          isActive={path === paths.sarii}
          className={cn('text-[15px] xl:text-[17px]', {
            'text-black': isBlackNavigation(),
          })}
        />

        <NavigationLink
          text={t('contacts')}
          href={paths.contact}
          isActive={path === paths.contact}
          className={cn('text-[15px] xl:text-[17px]', {
            'text-black': isBlackNavigation(),
          })}
        />
      </div>
    </div>
  );
}
