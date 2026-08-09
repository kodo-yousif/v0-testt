import { Locale } from 'next-intl';
import CardCarousel from './card-carousel';
import getHistory from '@/lib/cms/get-history';
import { getCmsTenant } from '@/lib/cms/tenant';
import { SectionBaseProps } from '@/types/section';

export type HistoryCarouselProps = SectionBaseProps & {
  title: string;
  /**
   * Website tenant id — the route-group folder name (`tajikistan`, `uzbekistan`, …). Omitted on
   * the main site, which the CMS models as `TCA`.
   */
  tenantId?: string;
  locale: Locale;
};

/**
 * The history timeline, wired to the CMS.
 *
 * `CardCarousel` is a client component, so the fetch lives here instead: this stays a server
 * component, which keeps the milestones in the initial HTML (the About page is indexed) and
 * keeps the CMS origin out of the browser bundle. The carousel itself remains a dumb renderer
 * that takes `items`, so it is still reusable with hardcoded content elsewhere.
 *
 * Only `items` comes from the CMS — the section heading and anchor id are page chrome and stay
 * in the page's content JSON, which is why they arrive as props.
 */
export default async function HistoryCarousel({
  id,
  title,
  tenantId,
  locale,
}: HistoryCarouselProps) {
  const items = await getHistory(getCmsTenant(tenantId), locale);

  if (!items.length) return null;

  return <CardCarousel id={id} title={title} items={items} />;
}
