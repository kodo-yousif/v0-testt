'use client';

import SectionHeading from '@/components/general/section-heading';
import ModelSelection from './components/model-selection';
import MobileModelInfo from './components/mobile-model-info';
import DesktopModelInfo from './components/desktop-model-info';
import { useCarModels } from '@/contexts/cms-data-context';
import { useEnv } from '@/contexts/env-context';
import { KatashikiVariant } from '@/lib/cms/types';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { MODEL_QUERY_PARAM_KEY } from '@/store/static-variables';
import { useCallback, useEffect, useState } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { Locale, useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';

async function fetchVariants(
  baseUrl: string,
  modelId: string,
  locale: Locale
): Promise<KatashikiVariant[]> {
  try {
    const res = await fetch(`${baseUrl}/cms/website/variants/${modelId}`, {
      cache: 'no-cache',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',

        'Accept-Language': locale,
      },
    });
    if (!res.ok) {
      console.warn(
        `Failed to fetch car model variants: ${res.status} ${res.statusText}`
      );
      return [];
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export type ModelsListProps = SectionBaseProps & {
  title: string;
};

export default function ModelsList({ id, title }: ModelsListProps) {
  const locale = useLocale();
  const { cmsVehicleFunctionsBaseUrl } = useEnv();
  const carModels = useCarModels();

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const models = carModels.models;

  const selectedCarId = searchParams.get(MODEL_QUERY_PARAM_KEY) || '';

  const selectedCarIndex = models.findIndex(
    model => model.id === selectedCarId
  );

  const resolvedSelectedCarIndex = selectedCarIndex >= 0 ? selectedCarIndex : 0;

  const selectedCar = models[resolvedSelectedCarIndex];

  const [variants, setVariants] = useState<KatashikiVariant[]>([]);
  const [isLoadingVariants, setIsLoadingVariants] = useState(true);

  useEffect(() => {
    if (!selectedCar?.id) return;

    setIsLoadingVariants(true);
    fetchVariants(cmsVehicleFunctionsBaseUrl, selectedCar.id, locale)
      .then(setVariants)
      .finally(() => setIsLoadingVariants(false));
  }, [selectedCar?.id, locale, cmsVehicleFunctionsBaseUrl]);

  const handleModelChange = useCallback(
    (nextIndex: number) => {
      const nextModel = models[nextIndex];
      if (!nextModel) return;

      const nextCode = nextModel.id || '';
      const currentCode = searchParams.get(MODEL_QUERY_PARAM_KEY) || '';
      if (currentCode === nextCode) return;

      const params = new URLSearchParams(searchParams.toString());
      if (nextCode) params.set(MODEL_QUERY_PARAM_KEY, nextCode);
      else params.delete(MODEL_QUERY_PARAM_KEY);

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [models, pathname, router, searchParams]
  );

  if (!models.length) return null;

  return (
    <section id={id} className="container">
      <SectionHeading title={title} />
      <div className="standard-padding">
        <ModelSelection
          id={id ?? 'models-list'}
          models={models}
          onChange={handleModelChange}
          activeIndex={resolvedSelectedCarIndex}
        />
        <div
          className={cn('relative', {
            'pointer-events-none': isLoadingVariants,
          })}
        >
          <div
            className={cn(
              'absolute inset-0 z-50 hidden items-center justify-center bg-white/70',
              { flex: isLoadingVariants }
            )}
          >
            <Spinner className="size-10 text-primary" />
          </div>
          <MobileModelInfo
            id={id ?? 'models-list'}
            variants={variants}
            carData={selectedCar}
          />
          <DesktopModelInfo
            id={id ?? 'models-list'}
            variants={variants}
            carData={selectedCar}
          />
        </div>
      </div>
    </section>
  );
}
