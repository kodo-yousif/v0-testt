import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import HeroCarousel from '@/components/sections/banners/hero-carousel';
import CountryCards from '@/components/sections/contents/country-cards';
import AdvantageCards from '@/components/sections/contents/advantage-cards';
import NewsFeed from '@/components/sections/collections/news-feed';
import { getHeroSlides } from '@/lib/cms/get-gallery';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

const ORIGIN = process.env.ORIGIN_URL ?? 'https://www.toyota-centralasia.com';
const OG_LOCALES: Record<string, string> = { en: 'en_US', ru: 'ru_RU' };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const m = meta[locale as keyof typeof meta] ?? meta.en;
  const url = `${ORIGIN}/${locale}`;

  return {
    title: { absolute: `${m.title} | TCA` },
    description: m.description,
    alternates: {
      canonical: url,
      languages: { en: `${ORIGIN}/en`, ru: `${ORIGIN}/ru` },
    },
    openGraph: {
      type: 'website',
      siteName: 'Toyota Central Asia',
      locale: OG_LOCALES[locale] ?? OG_LOCALES.en,
      url,
      title: m.title,
      description: m.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
    },
  };
}

/** Scrim for the carousel slides — a left gradient on desktop, a top one on mobile. */
const HERO_OVERLAYS = (
  <>
    <div className="absolute top-0 left-0 -z-10 hidden h-full w-[40%] bg-linear-to-r from-black/50 to-transparent sm:block" />
    <div className="absolute top-0 left-0 -z-10 h-[60%] w-full bg-linear-to-b from-black/40 to-transparent sm:hidden" />
  </>
);

export default async function HomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  const heroSlides = await getHeroSlides('TCA', locale as Locale);
  const [lead] = heroSlides;

  return (
    <main>
      {lead && (
        <HeroCarousel
          id={t.hero.id}
          title={lead.title}
          description={lead.description}
          cta={lead.cta}
          slides={heroSlides.map(slide => ({
            image: slide.image,
            mobileImage: slide.mobileImage,
            imageAlt: slide.imageAlt,
          }))}
          overlays={HERO_OVERLAYS}
        />
      )}
      <CountryCards {...t.countries} />
      <AdvantageCards {...t.advantages} />
      <NewsFeed {...t.news} />
    </main>
  );
}
