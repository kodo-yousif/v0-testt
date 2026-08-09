import { setRequestLocale } from 'next-intl/server';
import type { Locale } from 'next-intl';
import ModelHeroCarousel, {
  type ModelHeroSlideItem,
} from '@/components/sections/banners/model-hero-carousel';
import ImageLinkCards from '@/components/sections/contents/image-link-cards';
import PromoVideoSlider from '@/components/sections/sliders/promo-video-slider';
import NewsGrid from '@/components/sections/collections/news-grid';
import TestDriveFormBanner from '@/components/sections/forms/test-drive-form-banner';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import {
  getHeroSlides,
  getPromoVideoSlides,
  type HeroSlideRecord,
} from '@/lib/cms/get-gallery';
import { getDealerCompanies, type DealerCompany } from '@/lib/cms/get-dealers';
import { getTenantById } from '@/tenants/config';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

const TENANT = 'turkmenistan';
const DEALERS_URL = '/dealers';

const tenant = getTenantById(TENANT)!;

const dealerHref = (dealers: DealerCompany[]) =>
  dealers[0] ? `${DEALERS_URL}/${dealers[0].slug}` : DEALERS_URL;

export const generateMetadata = createTenantPageMetadata(TENANT, meta);

const HERO_OVERLAYS = (
  <>
    <div className="absolute top-0 left-0 -z-10 h-[80%] w-full bg-linear-to-b from-black/85 to-transparent sm:hidden" />
    <div className="absolute inset-x-0 top-0 -z-10 hidden h-[41%] bg-linear-to-b from-black to-transparent sm:block" />
    <div className="absolute inset-y-0 left-0 -z-10 hidden w-[56%] bg-linear-to-r from-black/75 from-29% via-black/22 via-91% to-transparent sm:block" />
  </>
);

const plainText = (html: string) =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function cmsHeroSlides(slides: HeroSlideRecord[]): ModelHeroSlideItem[] {
  return slides.map((slide, index) => {
    const href = slide.cta.url || '#';

    return {
      slug: href.split('/').filter(Boolean).pop() ?? `slide-${index}`,
      modelName: plainText(slide.title),
      title: slide.title,
      description: slide.description,
      image: slide.image,
      mobileImage: slide.mobileImage,
      imageAlt: slide.imageAlt,
      href,
    };
  });
}

export default async function TurkmenistanHomePage({
  params,
}: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as 'ru');

  const t = content[locale as keyof typeof content] ?? content.ru;

  const [cmsSlides, promoSlides, dealers] = await Promise.all([
    getHeroSlides('Turkmenistan', locale as Locale),
    getPromoVideoSlides('Turkmenistan', locale as Locale),
    getDealerCompanies(locale as Locale, tenant.regionId),
  ]);

  const more = {
    ...t.more,
    items: t.more.items.map(item =>
      'url' in item.cta && item.cta.url === DEALERS_URL
        ? { ...item, cta: { ...item.cta, url: dealerHref(dealers) } }
        : item
    ),
  };

  return (
    <main>
      <ModelHeroCarousel
        id={t.hero.id}
        ctaText={cmsSlides[0]?.cta.text ?? ''}
        slides={cmsHeroSlides(cmsSlides)}
        overlays={HERO_OVERLAYS}
      />
      <ImageLinkCards {...more} />
      <PromoVideoSlider {...t.promo} items={promoSlides} />
      <NewsGrid {...t.news} tenantId="turkmenistan" locale={locale as Locale} />
      <TestDriveFormBanner {...t.testDrive} />
    </main>
  );
}
