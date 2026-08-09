import type { PageMeta } from '@/types/page-meta';
import ru from './ru.json';
import en from './en.json';
import ruMeta from './ru-meta.json';
import enMeta from './en-meta.json';

export const content = { ru, en } satisfies Record<string, typeof ru>;

export const meta = { ru: ruMeta, en: enMeta } satisfies Record<
  string,
  PageMeta
>;

export type ModelsContent = typeof ru;
export type SharedContent = ModelsContent['shared'];
export type ModelContent = ModelsContent['models'][number];

const DEFAULT_LOCALE = 'ru';

const localized = (locale: string): ModelsContent =>
  content[locale as keyof typeof content] ?? content[DEFAULT_LOCALE];

export const getSharedContent = (locale: string): SharedContent =>
  localized(locale).shared;

export const findModelContent = (
  locale: string,
  slug: string
): ModelContent | null =>
  localized(locale).models.find(model => model.slug === slug) ?? null;

export const findVariantIndex = (
  variants: { slug: string }[],
  slug?: string
): number => {
  if (!slug) return 0;
  const index = variants.findIndex(variant => variant.slug === slug);
  return index >= 0 ? index : 0;
};
