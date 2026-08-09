import { setRequestLocale } from 'next-intl/server';
import DualCtaHero from '@/components/sections/banners/dual-cta-hero';
import BrochureDownload from '@/components/sections/contents/brochure-download';
import NumberedFaq from '@/components/sections/contents/numbered-faq';
import DetailedInquiryForm from '@/components/sections/forms/detailed-inquiry-form';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createTenantPageMetadata('turkmenistan', meta);

/** Scrim for this page's hero photo. The shot ships clean (no baked-in darkening),
    and it is bright where the copy sits, so the mobile layer runs the full height
    and the desktop pair leans heavier than most. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute inset-x-0 top-0 -z-10 h-full bg-linear-to-b from-black/70 to-black/20 sm:hidden" />
    <div className="absolute inset-x-0 top-0 -z-10 hidden h-[90%] bg-linear-to-b from-black/70 to-transparent sm:block" />
    <div className="absolute inset-y-0 left-0 -z-10 hidden w-[55%] bg-linear-to-r from-black/70 via-black/30 to-transparent sm:block" />
  </>
);

export default async function TurkmenistanSupportPage({
  params,
}: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as 'ru');

  const t = content[locale as keyof typeof content] ?? content.ru;

  return (
    <main>
      <DualCtaHero {...t.hero} overlays={HERO_OVERLAYS} />
      <NumberedFaq {...t.faq} />
      <BrochureDownload {...t.brochure} />
      <DetailedInquiryForm {...t.form} />
    </main>
  );
}
