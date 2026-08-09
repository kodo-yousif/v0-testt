#!/usr/bin/env node
/**
 * Scaffolds a new static page on the main site.
 *
 * Creates src/app/[locale]/<slug>/ with page.tsx, the content barrel and
 * empty content/meta JSONs for every locale, and registers the slug in the
 * sitemap's PAGES list. After scaffolding: compose sections (see
 * docs/content-map.md), fill the JSONs, then run `npm run gen:map` and
 * `npm run typecheck`.
 *
 * Run: npm run new-page -- <slug>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOCALE_DIR = path.join(ROOT, 'src', 'app', '[locale]');
const SITEMAP_PATH = path.join(ROOT, 'src', 'app', 'sitemap.ts');
const LOCALES = ['en', 'ru'];

// Tenant route trees live at src/app/<tenant>; a page slug must never shadow them.
const RESERVED = [
  'uzbekistan',
  'uzbekistan-promo',
  'turkmenistan',
  'tajikistan',
  'api',
  'forms',
];

const slug = process.argv[2];

if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(
    'Usage: npm run new-page -- <slug>   (kebab-case, e.g. "gr-sport")'
  );
  process.exit(1);
}
if (RESERVED.includes(slug)) {
  console.error(`"${slug}" is reserved (tenant or system path).`);
  process.exit(1);
}

const pageDir = path.join(LOCALE_DIR, slug);
if (fs.existsSync(pageDir)) {
  console.error(`src/app/[locale]/${slug} already exists.`);
  process.exit(1);
}

const pascal = slug
  .split('-')
  .map(w => w[0].toUpperCase() + w.slice(1))
  .join('');
const titleCase = slug
  .split('-')
  .map(w => w[0].toUpperCase() + w.slice(1))
  .join(' ');

const pageTsx = `import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('${slug}', meta);

export default async function ${pascal}Page({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;
  void t; // remove once the first section reads from t

  return (
    <main>
      {/* Compose sections from docs/content-map.md, e.g.
          <FloatingHero {...t.hero} /> */}
    </main>
  );
}
`;

const barrelTs = `import type { PageMeta } from '@/types/page-meta';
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
`;

fs.mkdirSync(path.join(pageDir, 'content'), { recursive: true });
fs.writeFileSync(path.join(pageDir, 'page.tsx'), pageTsx);
fs.writeFileSync(path.join(pageDir, 'content', 'index.ts'), barrelTs);
for (const locale of LOCALES) {
  fs.writeFileSync(path.join(pageDir, 'content', `${locale}.json`), '{}\n');
  fs.writeFileSync(
    path.join(pageDir, 'content', `${locale}-meta.json`),
    `${JSON.stringify(
      {
        title: `${titleCase} | Toyota Central Asia`,
        description: `TODO: ${locale} meta description for ${slug}`,
      },
      null,
      2
    )}\n`
  );
}

// Register the slug in the sitemap's PAGES list.
const sitemap = fs.readFileSync(SITEMAP_PATH, 'utf8');
const marker = '] as const;';
if (sitemap.includes(`'${slug}'`)) {
  console.log(`sitemap.ts already lists '${slug}'.`);
} else if (sitemap.includes(marker)) {
  fs.writeFileSync(
    SITEMAP_PATH,
    sitemap.replace(marker, `  '${slug}',\n${marker}`)
  );
  console.log(`Added '${slug}' to PAGES in src/app/sitemap.ts.`);
} else {
  console.warn(
    'Could not find the PAGES list in src/app/sitemap.ts — add the slug there manually.'
  );
}

console.log(`
Scaffolded src/app/[locale]/${slug}/

Next steps:
  1. Pick sections in docs/content-map.md and compose them in page.tsx.
  2. Fill content/en.json (source of truth), then mirror keys in ru.json.
  3. Write real titles/descriptions in en-meta.json and ru-meta.json —
     SEO stays in those files; never add a "meta" key to en.json/ru.json.
  4. Images: AVIF only — npm run compress <dir>, files under public/ or blob storage.
  5. Verify: npm run gen:map && npm run typecheck
`);
