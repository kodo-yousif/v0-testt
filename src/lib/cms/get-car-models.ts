import { Locale } from 'next-intl';
import { VehicleModel } from './types';

export type CarModelsData = {
  models: VehicleModel[];
  groups: { name: string; models: VehicleModel[] }[];
};

export const DEFAULT_CAR_MODELS: CarModelsData = { models: [], groups: [] };

export default async function getCarModels(
  locale: Locale
): Promise<CarModelsData> {
  try {
    const res = await fetch(
      // locale in the URL: Next's fetch cache keys on URL, not headers.
      `${process.env.CMS_VEHICLE_FUNCTIONS_BASE_URL!}/cms/website/models?accept-language=${locale}`,
      {
        cache: 'no-store',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',

          'Accept-Language': locale,
        },
      }
    );

    if (!res.ok) {
      console.warn(
        `Failed to fetch car models: ${res.status} ${res.statusText}`
      );
      return DEFAULT_CAR_MODELS;
    }

    const data = await res.json();

    // Ensure models is an array
    if (!Array.isArray(data)) {
      console.warn('Invalid car models data format: models should be an array');
      return DEFAULT_CAR_MODELS;
    }

    const sortedData = [...data].sort((a: VehicleModel, b: VehicleModel) => {
      const nameA = (a?.displayName || '').toLowerCase();
      const nameB = (b?.displayName || '').toLowerCase();

      const categoryOrderA =
        a?.categoryDisplayOrder ??
        a?.CategoryDisplayOrder ??
        Number.MAX_SAFE_INTEGER;

      const categoryOrderB =
        b?.categoryDisplayOrder ??
        b?.CategoryDisplayOrder ??
        Number.MAX_SAFE_INTEGER;

      const orderA = a?.displayOrder ?? Number.MAX_SAFE_INTEGER;
      const orderB = b?.displayOrder ?? Number.MAX_SAFE_INTEGER;

      if (categoryOrderA !== categoryOrderB) {
        return categoryOrderA - categoryOrderB;
      }

      if (orderA !== orderB) {
        return orderA - orderB;
      }

      return nameA.localeCompare(nameB);
    });

    const groupsMap = new Map<string, VehicleModel[]>();

    sortedData?.forEach((model: VehicleModel) => {
      // model.category =
      //   VehicleModels[
      //     Math.floor(Math.random() * (VehicleModels.length - 1)) + 1
      //   ];

      if (model?.category) {
        const category = (model.category || '').trim();
        const list = groupsMap.get(category) || [];
        list.push(model);
        groupsMap.set(category, list);
      }
    });

    const groups = Array.from(groupsMap.entries()).map(([name, models]) => ({
      name,
      models,
    }));

    return {
      models: sortedData,
      groups,
    };
  } catch (error) {
    console.error('Error fetching car models:', error);
    return DEFAULT_CAR_MODELS;
  }
}
