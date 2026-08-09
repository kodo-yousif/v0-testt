import { Locale } from 'next-intl';
import SectionHeading from '@/components/general/section-heading';
import MarqueeGalleryRows from './components/marquee-gallery-rows';
import { splitInHalf } from '@/lib/split-in-half';
import getMarqueeGallery from '@/lib/cms/get-gallery';
import { getCmsTenant } from '@/lib/cms/tenant';
import { SectionBaseProps } from '@/types/section';

export type MarqueeCard = {
  title: string;
  description: string;
  image: string;
};

export type MarqueeGalleryProps = SectionBaseProps & {
  title: string;
  description: string;
  tenantId?: string;
  locale: Locale;
};

export default async function MarqueeGallery({
  id,
  title,
  description,
  tenantId,
  locale,
}: MarqueeGalleryProps) {
  const items = await getMarqueeGallery(getCmsTenant(tenantId), locale);

  if (!items.length) return null;

  const [listOne, listTwo] = splitInHalf(items);

  return (
    <section id={id}>
      <SectionHeading
        title={title}
        classNames="container"
        description={description}
      />
      <MarqueeGalleryRows topRow={listOne} bottomRow={listTwo} />
      <div className="md:-mt-5" />
    </section>
  );
}
