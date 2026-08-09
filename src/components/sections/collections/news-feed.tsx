import { Locale } from 'next-intl';
import { getLocale } from 'next-intl/server';
import SectionHeading from '@/components/general/section-heading';
import getNews from '@/lib/cms/get-news';
import { getCmsTenant } from '@/lib/cms/tenant';
import { SectionBaseProps } from '@/types/section';
import NewsFeedCarousel from './components/news-feed-carousel';

export type NewsFeedProps = SectionBaseProps & {
  title: string;
  description: string;
  tenantId?: string;
};

export default async function NewsFeed({
  id,
  title,
  description,
  tenantId,
}: NewsFeedProps) {
  const locale = (await getLocale()) as Locale;

  const items = await getNews(getCmsTenant(tenantId), locale);

  if (!items.length) return null;

  return (
    <section id={id}>
      <SectionHeading
        title={title}
        classNames="container"
        description={description}
      />
      <NewsFeedCarousel items={items} id={id ?? 'news'} />
    </section>
  );
}
