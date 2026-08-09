import { setRequestLocale } from 'next-intl/server';
import BlackNavigation from '@/components/general/black-navigation';
import ArticleHeading from '@/components/sections/contents/article-heading';
import ArticleSection from '@/components/sections/contents/article-section';
import createTenantPageMetadata from '@/lib/create-tenant-page-metadata';
import { content, meta } from './content';
import type { LocalePageProps } from '@/types/page';

export const generateMetadata = createTenantPageMetadata('turkmenistan', meta);

export default async function TurkmenistanLegalInformationPage({
  params,
}: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale as 'ru');

  const t = content[locale as keyof typeof content] ?? content.ru;

  return (
    <main>
      {/* The page has no hero — the nav sits on white and needs the dark treatment. */}
      <BlackNavigation />
      <ArticleHeading {...t.heading} />
      {t.articles.map(article => (
        <ArticleSection key={article.id} {...article} />
      ))}
    </main>
  );
}
