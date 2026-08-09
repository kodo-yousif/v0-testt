import SectionHeading from '@/components/general/section-heading';
import DealersMapContainer from './components/dealers-map-container';
import getCompanyBranches from '@/lib/cms/get-branches';
import { getLocale } from 'next-intl/server';
import { SectionBaseProps } from '@/types/section';

export type DealersMapProps = SectionBaseProps & {
  title: string;
  description: string;
};

export default async function DealersMap({
  id,
  title,
  description,
}: DealersMapProps) {
  const { branches, countries } = await getCompanyBranches(
    'RetailerOrDealer',
    await getLocale()
  );

  if (!branches.length) return null;

  return (
    <section id={id}>
      <SectionHeading classNames="container" title={title} />

      <div
        className="paragraph standard-padding container mb-12 hidden text-justify md:block"
        dangerouslySetInnerHTML={{ __html: description }}
      />

      <DealersMapContainer branches={branches} countries={countries} />

      <div
        className="paragraph standard-padding container mt-8 text-justify md:hidden"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </section>
  );
}
