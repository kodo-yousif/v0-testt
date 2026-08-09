import SectionHeading from '@/components/general/section-heading';
import getCompanyBranches from '@/lib/cms/get-branches';
import { getLocale } from 'next-intl/server';
import DealersListContainer from './components/dealers-list-container';
import { SectionBaseProps } from '@/types/section';

export type DealersListProps = SectionBaseProps & {
  title: string;
  description: string;
};

export default async function DealersList({
  id,
  title,
  description,
}: DealersListProps) {
  const { branches, countries } = await getCompanyBranches(
    'RetailerOrDealer',
    await getLocale()
  );

  if (!branches.length) return null;

  return (
    <section id={id} className="standard-padding container overflow-visible!">
      <SectionHeading noPadding title={title} description={description} />
      <DealersListContainer
        branches={branches}
        countries={countries}
        description={description}
      />
    </section>
  );
}
