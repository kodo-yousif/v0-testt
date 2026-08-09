import type { PageMeta } from '@/types/page-meta';
import ru from './ru.json';
import en from './en.json';
import ruMeta from './ru-meta.json';
import enMeta from './en-meta.json';

// ru is the tenant's default locale and the source of truth — the design's
// actual language. en is typed against it so a missing/mistyped key fails here.
export const content = { ru, en } satisfies Record<string, typeof ru>;

// SEO only, never mixed into the content JSONs above — see docs/seo.md.
// `{company}` is filled from the resolved dealer at request time.
export const meta = { ru: ruMeta, en: enMeta } satisfies Record<
  string,
  PageMeta
>;
