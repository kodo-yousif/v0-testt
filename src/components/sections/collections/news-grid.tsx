import { Locale } from 'next-intl';
import SectionHeading from '@/components/general/section-heading';
import getNews from '@/lib/cms/get-news';
import { getCmsTenant } from '@/lib/cms/tenant';
import formatRelativeTime from '@/lib/format-relative-time';
import { SectionBaseProps } from '@/types/section';
import NewsGridLayout from './components/news-grid-layout';
import type { NewsGridItem } from './components/news-grid-card';

export type { NewsGridItem };

export type NewsGridProps = SectionBaseProps & {
  title: string;
  description?: string;
  tenantId?: string;
  locale: Locale;
};

export default async function NewsGrid({
  id,
  title,
  description,
  tenantId,
  locale,
}: NewsGridProps) {
  const articles = await getNews(getCmsTenant(tenantId), locale);

  if (!articles.length) return null;

  const items: NewsGridItem[] = articles.map(article => ({
    title: article.title,
    description: article.description,
    image: article.image,
    imageAlt: article.imageAlt,
    timeLabel: formatRelativeTime(article.publishedDate, locale),
    location: article.location,
  }));

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} description={description} />
      <NewsGridLayout items={items} id={id ?? 'news'} />
    </section>
  );
}
