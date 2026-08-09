import SectionHeading from '@/components/general/section-heading';
import TabbedCardsContent from './components/tabbed-cards-content';
import { SectionBaseProps } from '@/types/section';

export type ManagerCard = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

export type ManagerGroup = {
  title: string;
  cards: ManagerCard[];
};

export type ManagerTab = {
  label: string;
  ungrouped: ManagerCard[];
  groups: ManagerGroup[];
};

export type TabbedCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  tabs: ManagerTab[];
};

export default function TabbedCards({
  id,
  title,
  description,
  tabs,
}: TabbedCardsProps) {
  if (!tabs.length) return null;

  return (
    <section id={id} className="container">
      <SectionHeading
        centered
        title={title}
        classNames="[&_.title]:text-center"
        descriptionElement={
          <div
            className="paragraph mx-auto mt-5 *:text-center! sm:w-[70%] md:mt-[30px] md:w-[50%]"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        }
      />

      <TabbedCardsContent tabs={tabs} />
    </section>
  );
}
