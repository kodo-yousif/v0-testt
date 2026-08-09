import { Locale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PromotionsShowcase from '@/components/sections/promotions/promotions-showcase';
import FeedbackFormBanner from '@/components/sections/forms/feedback-form-banner';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import getPromotions from '@/lib/cms/get-promotions';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createTenantPageMetadata('turkmenistan', meta);

export default async function TurkmenistanPromotionsPage({
  params,
}: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as 'ru');

  const t = content[locale as keyof typeof content] ?? content.ru;

  // Promotions are a record collection, so they come from the CMS, while the block around them
  // (heading, intro, carousel labels) stays in this page's content JSON. `items` is the only
  // prop that gets fed, which is why the section's own shape does not change here.
  const promotions = await getPromotions(
    'Turkmenistan',
    locale as Locale,
    t.promotions.linkText
  );

  return (
    <main>
      <PromotionsShowcase {...t.promotions} items={promotions} />
      <FeedbackFormBanner {...t.feedback} />
    </main>
  );
}
