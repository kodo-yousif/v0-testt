'use client';

import { useEffect, useMemo, useState } from 'react';
import { TriangleIcon } from 'lucide-react';
import CustomImage from '@/components/general/custom-image';
import NavigationLink from '@/components/general/navigation-link';
import ToyotaDropdown from '@/components/general/toyota-dropdown';
import { useBlackNavigation } from '@/store/use-black-navigation';
import { usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import type { WebMenuChild, WebMenuItem } from '.';

export default function ModelsMegaMenu({ item }: { item: WebMenuItem }) {
  const path = usePathname();
  const [isOpened, setIsOpened] = useState(false);
  const [chosenCategory, setChosenCategory] = useState<string | null>(null);
  const { isBlackNavigation } = useBlackNavigation();

  const models = useMemo(() => item.children ?? [], [item.children]);

  const isModelActive = (model: WebMenuChild) => model.href === path;

  const categories = useMemo(
    () =>
      Array.from(
        new Set(models.map(model => model.category?.trim()).filter(Boolean))
      ) as string[],
    [models]
  );

  useEffect(() => setChosenCategory(null), [path]);

  const activeCategory =
    chosenCategory ??
    models.find(isModelActive)?.category?.trim() ??
    categories[0] ??
    null;

  const shown = activeCategory
    ? models.filter(model => model.category?.trim() === activeCategory)
    : models;

  return (
    <ToyotaDropdown
      gap={0}
      triggerOnClick
      className="group"
      closeOnWindowScroll
      externalState={isOpened}
      position="bottom-window-centered"
      setExternalState={setIsOpened}
      trigger={
        <NavigationLink
          href="#"
          isActive={isOpened || models.some(isModelActive)}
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
        <div className="bg-card-gradient flex w-262.5 max-w-[min(calc(100vw-48px),1050px)] flex-col items-center gap-4 px-12 pt-5 pb-8">
          {categories.length > 1 && (
            <div className="mb-5 flex w-full flex-wrap justify-center gap-6">
              {categories.map(category => (
                <NavigationLink
                  key={category}
                  href="#"
                  text={category}
                  isActive={activeCategory === category}
                  onClick={event => {
                    event.preventDefault();
                    setChosenCategory(category);
                  }}
                  className="text-[17px]! font-light text-[#9c9c9c] data-[active='true']:text-white"
                />
              ))}
            </div>
          )}

          <div className="flex w-full flex-wrap justify-center gap-5">
            {shown.map(model => (
              <NavigationLink
                key={model.href}
                href={model.href}
                isActive={isModelActive(model)}
                onClick={() => setIsOpened(false)}
                className="group/indicator2 line-clamp-1 flex! shrink-0 flex-col! items-center overflow-hidden pb-3 text-[17px]! font-light text-ellipsis whitespace-nowrap text-[#9c9c9c] hover:text-white data-[active='true']:text-white! [&_.belt]:max-w-[70%] data-[active='true']:[&_.model-image]:opacity-100!"
              >
                <CustomImage
                  src={model.image}
                  alt={model.imageAlt}
                  sizes="200px"
                  className="model-image h-20 w-50 opacity-53 transition-all duration-500 *:object-contain *:object-bottom group-hover/indicator2:opacity-100 group-focus/indicator2:opacity-100 group-active/indicator2:opacity-100"
                />
                {model.text}
              </NavigationLink>
            ))}
          </div>
        </div>
      }
    />
  );
}
