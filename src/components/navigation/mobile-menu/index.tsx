'use client';

import { MenuIcon } from 'lucide-react';
import { Locale, useTranslations } from 'next-intl';
import { Suspense, useEffect, useState } from 'react';
import useClientSearchParams from '@/hooks/use-client-search-params';
import MobileLanguageSelector from './mobile-language-selector';
import { usePathname } from '@/i18n/navigation';
import { useBlackNavigation } from '@/store/use-black-navigation';
import { cn } from '@/lib/utils';
import ToyotaDropdown from '@/components/general/toyota-dropdown';
import NavigationLink from '@/components/general/navigation-link';
import TenantSubmenu from './tenant-submenu';
import type { WebMenuChild } from '../web-menu';
import { MODEL_QUERY_PARAM_KEY, paths } from '@/store/static-variables';
import { useCarModels } from '@/contexts/cms-data-context';
import { VehicleModels } from '@/lib/configs';

export type MobileMenuItem = {
  text: string;
  href: string;
  children?: WebMenuChild[];
};

type MobileMenuProps = {
  locale: Locale;
  items?: MobileMenuItem[];
  locales?: readonly Locale[];
};

export default function MobileMenu({
  locale,
  items,
  locales,
}: MobileMenuProps) {
  const [isAboutOpened, setIsAboutOpened] = useState(false);
  const [isModelsOpened, setIsModelsOpened] = useState(false);
  const t = useTranslations('Nav');

  const { isBlackNavigation } = useBlackNavigation();

  const path = usePathname();
  const searchParams = useClientSearchParams();
  const { groups } = useCarModels();

  const [isOpened, setIsOpened] = useState(false);

  const closeMenu = () => setIsOpened(false);

  const activeModelId = searchParams.get(MODEL_QUERY_PARAM_KEY);

  useEffect(() => {
    if (!isOpened) {
      setIsAboutOpened(false);
      setIsModelsOpened(false);
    }
  }, [isOpened]);

  if (items) {
    return (
      <ToyotaDropdown
        triggerOnClick
        closeOnWindowScroll
        externalState={isOpened}
        setExternalState={setIsOpened}
        position="bottom-end"
        className="lg:hidden"
        trigger={
          <button
            type="button"
            aria-expanded={isOpened}
            aria-label={isOpened ? t('closeMenu') : t('openMenu')}
            className={cn(
              'relative flex size-9.5 cursor-pointer items-center justify-center border text-white!',
              { 'border-black': isBlackNavigation() }
            )}
          >
            <MenuIcon
              className={cn('size-5', { 'text-black': isBlackNavigation() })}
            />
          </button>
        }
        dropdown={
          <div className="bg-card-gradient flex w-fit min-w-0! flex-col gap-2 border-none px-5 pe-10 pt-4.5 pb-6.5 shadow-[-5.1px_9.17px_15.9px_0_rgba(0,0,0,0.2)]! **:text-[19px] **:text-[#9c9c9c]">
            <div className="flex flex-col gap-4 **:font-light">
              {items.map(item =>
                item.children?.length ? (
                  <TenantSubmenu
                    key={item.href}
                    item={item}
                    menuOpened={isOpened}
                    onNavigate={closeMenu}
                  />
                ) : (
                  <NavigationLink
                    key={item.href}
                    text={item.text}
                    href={item.href}
                    onClick={closeMenu}
                    isActive={path === item.href}
                    className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
                  />
                )
              )}
            </div>
            <div className="mt-5 text-[16px]!">
              <Suspense fallback={<div />}>
                <MobileLanguageSelector
                  activeLocale={locale}
                  locales={locales}
                />
              </Suspense>
            </div>
          </div>
        }
      />
    );
  }

  return (
    <ToyotaDropdown
      triggerOnClick
      closeOnWindowScroll
      externalState={isOpened}
      setExternalState={setIsOpened}
      position="bottom-end"
      className="lg:hidden"
      trigger={
        <button
          type="button"
          aria-expanded={isOpened}
          aria-label={isOpened ? t('closeMenu') : t('openMenu')}
          className={cn(
            'relative flex size-9.5 cursor-pointer items-center justify-center border text-white!',
            {
              'border-black': isBlackNavigation(),
            }
          )}
        >
          <MenuIcon
            className={cn('size-5', {
              'text-black': isBlackNavigation(),
            })}
          />
        </button>
      }
      dropdown={
        <div className="bg-card-gradient flex w-fit min-w-0! flex-col gap-2 border-none px-5 pe-10 pt-4.5 pb-6.5 shadow-[-5.1px_9.17px_15.9px_0_rgba(0,0,0,0.2)]! **:text-[19px] **:text-[#9c9c9c]">
          <div className="flex flex-col gap-4 **:font-light">
            <NavigationLink
              text={t('home')}
              href={paths.home}
              onClick={closeMenu}
              isActive={path === paths.home}
              className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
            />
            <ToyotaDropdown
              relative
              triggerOnClick
              closeOnWindowScroll
              externalState={isAboutOpened}
              setExternalState={setIsAboutOpened}
              closeOnOutsideClick={false}
              trigger={iOpened => (
                <NavigationLink
                  href="#"
                  text={t('about')}
                  isActive={iOpened}
                  className="h-30px w-fit px-0 py-0 transition-none! data-[active='true']:font-normal! data-[active='true']:text-white! [&_.belt]:hidden!"
                />
              )}
              dropdown={
                <div className="relative flex flex-col pt-2">
                  <div className="absolute top-0 left-1.5 h-[calc(100%-19px)] w-px bg-[#9c9c9c]" />
                  <div className="flex flex-col gap-2 **:text-[16px]!">
                    <div className="relative ms-5 flex h-10 items-center">
                      <NavigationLink
                        text={t('history')}
                        href={paths.history}
                        onClick={closeMenu}
                        isActive={path === paths.history}
                        className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
                      />
                      <div className="absolute -left-3.5 h-px w-2 bg-[#9c9c9c]" />
                    </div>
                    <div className="relative ms-5 flex h-10 items-center">
                      <NavigationLink
                        text={t('ourLife')}
                        href={paths.ourLife}
                        onClick={closeMenu}
                        isActive={path === paths.ourLife}
                        className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
                      />
                      <div className="absolute -left-3.5 h-px w-2 bg-[#9c9c9c]" />
                    </div>
                    <div className="relative ms-5 flex h-10 items-center">
                      <NavigationLink
                        text={t('vacancies')}
                        href={paths.vacancies}
                        onClick={closeMenu}
                        isActive={path === paths.vacancies}
                        className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
                      />
                      <div className="absolute -left-3.5 h-px w-2 bg-[#9c9c9c]" />
                    </div>
                    <div className="relative ms-5 flex h-10 items-center">
                      <NavigationLink
                        text={t('local')}
                        href={paths.local}
                        onClick={closeMenu}
                        isActive={path === paths.local}
                        className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
                      />
                      <div className="absolute -left-3.5 h-px w-2 bg-[#9c9c9c]" />
                    </div>
                  </div>
                </div>
              }
            />
            {groups.length ? (
              <ToyotaDropdown
                relative
                triggerOnClick
                closeOnWindowScroll
                closeOnOutsideClick={false}
                externalState={isModelsOpened}
                setExternalState={setIsModelsOpened}
                trigger={iOpened => (
                  <NavigationLink
                    href="#"
                    text={t('models')}
                    isActive={iOpened}
                    className="h-30px w-fit px-0 py-0 transition-none! data-[active='true']:font-normal! data-[active='true']:text-white! [&_.belt]:hidden!"
                  />
                )}
                dropdown={
                  <div className="relative flex flex-col pt-0">
                    <div className="flex flex-col gap-0 **:text-[16px]!">
                      {groups.map((group, i) => (
                        <ToyotaDropdown
                          relative
                          closeOnWindowScroll
                          key={group?.name + i}
                          triggerOnClick
                          trigger={iOpened => (
                            <div className="relative ms-5 flex h-10 items-center">
                              <NavigationLink
                                href="#"
                                text={
                                  VehicleModels.includes(group?.name)
                                    ? // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                      // @ts-ignore
                                      t(group?.name)
                                    : group?.name
                                }
                                isActive={iOpened}
                                className="h-30px w-fit px-0 py-0 transition-none! data-[active='true']:font-normal! data-[active='true']:text-white! [&_.belt]:hidden!"
                              />
                              <div className="absolute -left-3.5 h-px w-2 bg-[#9c9c9c]" />
                            </div>
                          )}
                          dropdown={
                            <div className="relative ml-4 flex flex-col pt-2">
                              <div className="absolute top-0 left-1.5 h-[calc(100%-19px)] w-px bg-[#9c9c9c]" />
                              <div className="flex flex-col gap-2 **:text-[16px]!">
                                {group?.models.map(model => (
                                  <div
                                    key={model.id}
                                    className="relative ms-5 flex h-10 items-center"
                                  >
                                    <NavigationLink
                                      text={model.displayName || model.name}
                                      href={{
                                        pathname: paths.models,
                                        query: {
                                          [MODEL_QUERY_PARAM_KEY]: model.id,
                                        },
                                      }}
                                      onClick={() => {
                                        closeMenu();
                                      }}
                                      isActive={
                                        path === paths.models &&
                                        activeModelId === model.id
                                      }
                                      className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
                                    />
                                    <div className="absolute -left-3.5 h-px w-2 bg-[#9c9c9c]" />
                                  </div>
                                ))}
                              </div>
                            </div>
                          }
                        />
                      ))}
                    </div>
                  </div>
                }
              />
            ) : (
              <NavigationLink
                text={t('models')}
                href={paths.models}
                onClick={closeMenu}
                isActive={path === paths.models}
                className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
              />
            )}
            <NavigationLink
              text={t('aboutHev')}
              onClick={closeMenu}
              href={paths.hev}
              isActive={path === paths.hev}
              className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
            />
            <NavigationLink
              text={t('dealers')}
              onClick={closeMenu}
              href={paths.dealers}
              isActive={path === paths.dealers}
              className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
            />
            <NavigationLink
              href={paths.sarii}
              onClick={closeMenu}
              text={t('Service Campaign')}
              isActive={path === paths.sarii}
              className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
            />
            <NavigationLink
              onClick={closeMenu}
              text={t('contacts')}
              href={paths.contact}
              isActive={path === paths.contact}
              className="h-30px w-fit px-0 py-0 pb-0.5! data-[active='true']:font-normal! data-[active='true']:text-white!"
            />
          </div>
          <div className="mt-5 text-[16px]!">
            <Suspense fallback={<div />}>
              <MobileLanguageSelector activeLocale={locale} />
            </Suspense>
          </div>
        </div>
      }
    />
  );
}
