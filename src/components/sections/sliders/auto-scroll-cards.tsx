import SectionHeading from '@/components/general/section-heading';
import { SectionBaseProps } from '@/types/section';
import AutoScrollCardsContainer from './components/auto-scroll-cards-container';

export type InitiativeItem = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

export type AutoScrollCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  items: InitiativeItem[];
};

export default function AutoScrollCards({
  id,
  title,
  description,
  items,
}: AutoScrollCardsProps) {
  if (!items.length) return null;

  return (
    <section id={id}>
      <SectionHeading
        centered
        title={title}
        classNames="container"
        descriptionElement={
          <div
            className="paragraph mx-auto mt-5 hidden text-[#1e1e1e] *:text-center! *:text-[18px]! sm:w-[70%] md:mt-[30px] md:block md:w-[50%]"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        }
      />

      <div className="mt-9 w-full overflow-x-clip *:select-none md:mt-10">
        <AutoScrollCardsContainer id={id} items={items} />
      </div>

      <div
        className="standard-padding paragraph mt-10 text-[#1e1e1e] *:text-center! *:text-[14px]! sm:hidden"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </section>
  );
}
