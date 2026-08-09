import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';
import type { FeatureBlock, PhotoObject, SectionFeatures } from './types';

export type TenantModelVariant = {
  slug: string;
  name: string;
  id: string;
  modelId: string;
  katashikiId: number;
  sfx: string;
  variantCode: string;
  class: string;
  bodyType: string;
  engine: string;
  engineType: string;
  cylinders: string;
  lightHeavyType: string | null;
  doors: string;
  fuel: string;
  transmission: string;
  tankCap: string;
  side: string | null;
  style: string | null;
  displayName: string;
  headline: string;
  tagline: string;
  description: string;
  displayOrder?: number;
  isNew: boolean;
  isAvailableForTestDrive: boolean;
  documents: unknown[];
  showcaseImages: PhotoObject[];
  price: string | null;
  features: string;
  image: string;
  imageAlt: string;
  specs: Record<string, string>;
};

export type TenantModelHero = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  cta: { action: string; text?: string; url?: string };
};

export type TenantModel = {
  slug: string;
  name: string;
  id: string;
  code: string;
  modelName: string;
  displayName: string;
  category?: string;
  categoryDisplayOrder?: number;
  displayOrder?: number;
  headline: string;
  tagline: string;
  description: string;
  priceDescription: string | null;
  isNew: boolean;
  icon: PhotoObject[];
  image: PhotoObject[];
  heroImage: PhotoObject[];
  additionalImages: PhotoObject[];
  interior: SectionFeatures | null;
  features: FeatureBlock[];
  hero: TenantModelHero;
  formImage: string;
  formImageAlt: string;
  variants: TenantModelVariant[];
};

export const getTenantModels = cache(
  async (tenantId: string, locale: string): Promise<TenantModel[]> => {
    const file = path.join(
      process.cwd(),
      'public',
      tenantId,
      'models',
      `${locale}.json`
    );

    try {
      const raw = await readFile(file, 'utf8');
      return (JSON.parse(raw) as { models?: TenantModel[] }).models ?? [];
    } catch (error) {
      console.error(`Failed to read models for ${tenantId}/${locale}:`, error);
      return [];
    }
  }
);

export async function getTenantModel(
  tenantId: string,
  locale: string,
  slug: string
): Promise<TenantModel | null> {
  const models = await getTenantModels(tenantId, locale);
  return models.find(model => model.slug === slug) ?? null;
}

export function resolveVariantIndex(model: TenantModel, slug?: string): number {
  if (!slug) return 0;
  const index = model.variants.findIndex(variant => variant.slug === slug);
  return index >= 0 ? index : 0;
}

export const modelHref = (model: Pick<TenantModel, 'slug'>) =>
  `/models/${model.slug}`;

export const variantHref = (
  model: Pick<TenantModel, 'slug'>,
  variant: Pick<TenantModelVariant, 'slug'>
) => `/models/${model.slug}?variant=${variant.slug}`;
