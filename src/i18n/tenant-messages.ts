import { createTranslator } from 'next-intl';
import type { AbstractIntlMessages, Locale } from 'next-intl';
import turkmenistanRu from '../../messages/turkmenistan/ru.json';
import turkmenistanEn from '../../messages/turkmenistan/en.json';
import uzbekistanRu from '../../messages/uzbekistan/ru.json';
import uzbekistanEn from '../../messages/uzbekistan/en.json';
import uzbekistanPromoRu from '../../messages/uzbekistan-promo/ru.json';
import tajikistanRu from '../../messages/tajikistan/ru.json';
import tajikistanEn from '../../messages/tajikistan/en.json';

/**
 * Tenant messages, statically imported so tenant routes prerender.
 *
 * The request config (src/i18n/request.ts) only serves the default tenant —
 * resolving a tenant there would need the `x-tenant-id` request header, and
 * reading headers() opts every route out of static generation. Tenant trees
 * instead pass these messages explicitly to NextIntlClientProvider (client
 * components) and use `getTenantTranslator` in server components.
 */
const TENANT_MESSAGES: Record<string, Record<string, AbstractIntlMessages>> = {
  uzbekistan: { ru: uzbekistanRu, en: uzbekistanEn },
  'uzbekistan-promo': { ru: uzbekistanPromoRu },
  turkmenistan: { ru: turkmenistanRu, en: turkmenistanEn },
  tajikistan: { ru: tajikistanRu, en: tajikistanEn },
};

const DEFAULT_LOCALE: Record<string, string> = {
  uzbekistan: 'ru',
  'uzbekistan-promo': 'ru',
  turkmenistan: 'ru',
  tajikistan: 'ru',
};

export type TenantId = keyof typeof DEFAULT_LOCALE;

export function getTenantMessages(
  tenant: TenantId,
  locale: string
): AbstractIntlMessages {
  const messages = TENANT_MESSAGES[tenant];
  return messages[locale] ?? messages[DEFAULT_LOCALE[tenant]];
}

export function getTenantTranslator(
  tenant: TenantId,
  locale: string,
  namespace: string
) {
  return createTranslator({
    locale: locale as Locale,
    messages: getTenantMessages(tenant, locale),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    namespace: namespace as any,
  });
}
