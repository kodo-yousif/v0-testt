import type { Metadata } from 'next';
import type { PageMeta } from '@/types/page-meta';

const ORIGIN = process.env.ORIGIN_URL ?? 'https://www.toyota-centralasia.com';

const OG_LOCALES: Record<string, string> = {
  en: 'en_US',
  ru: 'ru_RU',
};

/**
 * Builds the `generateMetadata` export for a migrated static page from its
 * `content/<locale>-meta.json` files.
 *
 * Emits the localized title/description plus per-page canonical and hreflang
 * alternates. The canonical override is mandatory: the locale layout sets
 * `canonical: /${locale}`, which cascades to any page that doesn't override it.
 *
 * Usage in page.tsx:
 *   export const generateMetadata = createPageMetadata('hev', meta);
 */
export default function createPageMetadata(
  slug: string,
  metas: { en: PageMeta } & Record<string, PageMeta>
) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale } = await params;
    const meta = metas[locale] ?? metas.en;
    const url = `${ORIGIN}/${locale}/${slug}`;

    return {
      // `absolute` bypasses the layout's `%s | TCA` template — meta JSONs
      // carry the full title.
      title: { absolute: meta.title },
      description: meta.description,
      keywords: meta.keywords,
      alternates: {
        canonical: url,
        languages: Object.fromEntries(
          Object.keys(metas).map(l => [l, `${ORIGIN}/${l}/${slug}`])
        ),
      },
      openGraph: {
        type: 'website',
        siteName: 'Toyota Central Asia',
        locale: OG_LOCALES[locale] ?? OG_LOCALES.en,
        url,
        title: meta.title,
        description: meta.description,
        ...(meta.ogImage ? { images: [meta.ogImage] } : {}),
      },
      twitter: {
        card: 'summary_large_image',
        title: meta.title,
        description: meta.description,
      },
    };
  };
}
