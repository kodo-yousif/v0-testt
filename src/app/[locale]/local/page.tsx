import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import BlackNavigation from '@/components/general/black-navigation';
import FloatingHero from '@/components/sections/banners/floating-hero';
import AutoScrollCards from '@/components/sections/sliders/auto-scroll-cards';
import PhotoGrid from '@/components/sections/galleries/photo-grid';
import QuoteCards from '@/components/sections/contents/quote-cards';
import ResultCards from '@/components/sections/contents/result-cards';
import ImageShowcaseCta from '@/components/sections/contents/image-showcase-cta';
import { getImageGallery } from '@/lib/cms/get-gallery';
import getNews from '@/lib/cms/get-news';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('local', meta);

export default async function LocalPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  const [events, initiatives] = await Promise.all([
    getImageGallery('Events', 'TCA', locale as Locale),
    getNews('TCA', locale as Locale, 'Initiative'),
  ]);

  return (
    <main>
      <BlackNavigation />
      <FloatingHero {...t.hero} />
      <AutoScrollCards
        {...t.initiatives}
        items={initiatives.map(item => ({
          title: item.title,
          subtitle: item.subtitle,
          description: item.description,
          image: item.image,
        }))}
      />
      <PhotoGrid
        {...t.gallery}
        images={events.landscape}
        mobileImages={events.portrait}
      />
      <QuoteCards {...t.quotes} />
      <ResultCards {...t.results} />
      <ImageShowcaseCta {...t.showcase} />
    </main>
  );
}
