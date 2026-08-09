import type { PageMeta } from '@/types/page-meta';
import en from './en.json';
import ru from './ru.json';
import enMeta from './en-meta.json';
import ruMeta from './ru-meta.json';

// en is the source of truth — a missing or mistyped key in another locale
// fails the build here.
export const content = { en, ru } satisfies Record<string, typeof en>;

export const meta = { en: enMeta, ru: ruMeta } satisfies Record<
  string,
  PageMeta
>;
