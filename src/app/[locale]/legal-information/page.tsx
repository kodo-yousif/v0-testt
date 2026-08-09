import { setRequestLocale } from 'next-intl/server';
import { Locale } from 'next-intl';
import BlackNavigation from '@/components/general/black-navigation';
import ArticleHeading from '@/components/sections/contents/article-heading';
import ArticleSection from '@/components/sections/contents/article-section';
import createPageMetadata from '@/lib/create-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createPageMetadata('legal-information', meta);

export default async function LegalInformationPage({
  params,
}: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = content[locale as keyof typeof content] ?? content.en;

  return (
    <main>
      <BlackNavigation />
      <ArticleHeading {...t.heading} />
      {t.articles.map((article, idx) => (
        <ArticleSection key={idx} {...article} />
      ))}
    </main>
  );
}
