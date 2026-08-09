import BlackNavigation from '@/components/general/black-navigation';
import CustomImage from '@/components/general/custom-image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: { locale: 'en' | 'ru' };
}): Promise<Metadata> {
  const locale = (await params)?.locale ?? 'en';
  const ORIGIN_URL = process.env.ORIGIN_URL!;

  const alternates = {
    canonical: `${ORIGIN_URL}/${locale}/soon`,
    languages: {
      en: `${ORIGIN_URL}/en/soon`,
      ru: `${ORIGIN_URL}/ru/soon`,
    },
  };

  const title =
    locale === 'ru'
      ? 'Страница в разработке | Toyota Central Asia'
      : 'Page Under Development | Toyota Central Asia';

  const description =
    locale === 'ru'
      ? 'Эта страница Toyota Central Asia в настоящее время находится в разработке. Скоро здесь появится новый контент.'
      : 'This Toyota Central Asia page is currently under development. New content is coming soon.';

  return {
    title,
    description,
    alternates,

    openGraph: {
      type: 'website',
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      url: `${ORIGIN_URL}/${locale}/soon`,
      siteName: 'Toyota Central Asia',
      title,
      description,
    },

    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },

    robots: {
      index: false,
      follow: false,
    },
  };
}
export default async function SoonPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations('Static');

  return (
    <section
      id="soon"
      className="relative flex h-screen items-center justify-center"
    >
      <BlackNavigation />
      <div className="standard-padding flex flex-col items-center gap-10">
        <h1 className="text-center text-[26px] font-light text-[#1e1e1e] uppercase md:text-[35px] xl:text-[56px]">
          {t('This page is under development')}
        </h1>
        <CustomImage
          StaticIImage
          src="/general-use/toyota-people.avif"
          className="aspect-674/432 max-w-[674px]"
        />
      </div>
    </section>
  );
}
