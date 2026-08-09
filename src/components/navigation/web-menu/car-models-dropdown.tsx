'use client';

import CustomImage from '@/components/general/custom-image';
import NavigationLink from '@/components/general/navigation-link';
import { VehicleModel } from '@/lib/cms/types';
import { VehicleModels } from '@/lib/configs';
import { MODEL_QUERY_PARAM_KEY, paths } from '@/store/static-variables';
import { useTranslations } from 'next-intl';
import useClientSearchParams from '@/hooks/use-client-search-params';
import { FunctionComponent, useEffect, useMemo, useState } from 'react';

interface CarModelsDropdownProps {
  models: VehicleModel[];
  onClick?: (clickedCar: VehicleModel) => void;
}

const getCategoryLabel = (model: VehicleModel) => (model.category || '').trim();

const CarModelsDropdown: FunctionComponent<CarModelsDropdownProps> = ({
  models,
  onClick,
}) => {
  const searchParams = useClientSearchParams();
  const [modelId, setModelId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const t = useTranslations('Nav');
  const categories = useMemo(() => {
    const catArray = Array.from(
      new Set(models.map(model => getCategoryLabel(model))).values()
    );

    return catArray.filter(
      category => !!category && category !== VehicleModels[0]
    );
  }, [models]);

  useEffect(() => {
    setIsMounted(true);
    setModelId(searchParams.get(MODEL_QUERY_PARAM_KEY));
  }, [searchParams]);

  useEffect(() => {
    if (!categories.length) {
      setActiveCategory(null);
      return;
    }

    const modelCategory = models.find(model => model.id === modelId);
    const nextCategory = modelCategory
      ? getCategoryLabel(modelCategory)
      : categories[0];

    setActiveCategory(prev => (prev === nextCategory ? prev : nextCategory));
  }, [categories, modelId, models]);

  const filteredModels = useMemo(
    () =>
      activeCategory
        ? models.filter(model => getCategoryLabel(model) === activeCategory)
        : models,
    [activeCategory, models]
  );

  return (
    <div className="bg-card-gradient flex w-262.5 max-w-[min(calc(100vw-48px),1050px)] flex-col items-center gap-4 px-12 pt-5 pb-8">
      {categories.length ? (
        <div className="mb-5 flex w-full flex-wrap justify-center gap-6">
          {categories.map(category => (
            <NavigationLink
              key={category}
              href="#"
              isActive={activeCategory === category}
              onClick={event => {
                event.preventDefault();
                setActiveCategory(category);
              }}
              className="text-[17px]! font-light text-[#9c9c9c] data-[active='true']:text-white"
            >
              {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                VehicleModels.includes(category || '') ? t(category) : category
              }
            </NavigationLink>
          ))}
        </div>
      ) : null}

      <div className="flex w-full flex-wrap justify-center gap-5">
        {filteredModels.map(item => (
          <NavigationLink
            key={item.id}
            href={{
              pathname: paths.models,
              query: { [MODEL_QUERY_PARAM_KEY]: item.id },
            }}
            isActive={isMounted && modelId === item.id}
            onClick={() => onClick && onClick(item)}
            className="group/indicator2 line-clamp-1 flex! shrink-0 flex-col! items-center overflow-hidden pb-3 text-sm text-[17px]! font-light text-ellipsis whitespace-nowrap text-[#9c9c9c] hover:text-white data-[active='true']:text-white! [&_.belt]:max-w-[70%] data-[active='true']:[&_.model-image]:opacity-100!"
          >
            <CustomImage
              fieldName="icon"
              alt={item.name}
              isCustomFieldName
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              src={item as any}
              className="model-image h-20 w-50 opacity-53 transition-all duration-500 *:object-contain *:object-bottom group-hover/indicator2:opacity-100 group-focus/indicator2:opacity-100 group-active/indicator2:opacity-100"
            />
            {item?.displayName}
          </NavigationLink>
        ))}
      </div>
    </div>
  );
};

export default CarModelsDropdown;
