import type { Metadata } from 'next';
import type { PageMeta } from '@/types/page-meta';
import { getTenantById } from '@/tenants/config';

const OG_LOCALES: Record<string, string> = {
  en: 'en_US',
  ru: 'ru_RU',
};

const TOKEN_PATTERN = /\{(\w+)\}/g;

const substitute = (value: string, tokens: Record<string, string>) =>
  value.replace(TOKEN_PATTERN, (match, token) => tokens[token] ?? match);

/**
 * Fills `{token}` placeholders across a meta record. Meta is plain text by rule
 * (Google prints raw tags), so the values are substituted as-is — a caller must
 * pass plain strings here, never the HTML a content JSON may carry.
 */
function fillTokens(meta: PageMeta, tokens: Record<string, string>): PageMeta {
  return {
    ...meta,
    title: substitute(meta.title, tokens),
    description: substitute(meta.description, tokens),
    ...(meta.keywords
      ? { keywords: meta.keywords.map(keyword => substitute(keyword, tokens)) }
      : {}),
  };
}

/**
 * Builds the `generateMetadata` export for a tenant page from its
 * `content/<locale>-meta.json` files — the tenant counterpart of
 * `createPageMetadata` (src/lib/create-page-metadata.ts).
 *
 * Differences from the main-site helper, both deliberate:
 * - No canonical / hreflang. A tenant is served on its own domain, pinned at
 *   request time by the `TENANT` env var, so the origin isn't known at build
 *   time and a guessed absolute URL would be worse than none.
 * - The title stays a plain string so the tenant layout's `%s | <Tenant name>`
 *   template applies. Page meta titles must therefore be the page part only
 *   ("Promotions"), never repeat the tenant name.
 *
 * Usage in a tenant page.tsx:
 *   export const generateMetadata = createTenantPageMetadata('tajikistan', meta);
 *
 * A dynamic route passes a third argument to fill `{token}` placeholders in the
 * meta JSON from the route's own data — the meta files stay the only place SEO
 * copy is authored, they just leave a slot for the part only the request knows:
 *   export const generateMetadata = createTenantPageMetadata<{ company: string }>(
 *     'tajikistan',
 *     meta,
 *     async ({ locale, company }) => ({ company: await dealerName(locale, company) })
 *   );
 */
export default function createTenantPageMetadata<
  Params extends Record<string, string> = Record<string, never>,
>(
  tenantId: string,
  metas: Record<string, PageMeta>,
  resolveTokens?: (
    params: { locale: string } & Params
  ) => Promise<Record<string, string>>
) {
  const tenant = getTenantById(tenantId);
  const fallbackLocale = tenant?.defaultLocale ?? Object.keys(metas)[0];

  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string } & Params>;
  }): Promise<Metadata> {
    const resolved = await params;
    const { locale } = resolved;
    const authored = metas[locale] ?? metas[fallbackLocale];
    const tokens = resolveTokens ? await resolveTokens(resolved) : undefined;
    const meta = tokens ? fillTokens(authored, tokens) : authored;

    return {
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords,
      openGraph: {
        type: 'website',
        siteName: tenant?.name,
        locale: OG_LOCALES[locale] ?? OG_LOCALES[fallbackLocale],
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
