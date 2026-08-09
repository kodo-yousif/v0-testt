import SectionHeading from '@/components/general/section-heading';
import { CtaData } from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';
import ModelSpecCardsContainer from './components/model-spec-cards-container';

export type ModelSpec = {
  /** Root-relative path to the row's icon (decorative — the label carries the meaning). */
  icon: string;
  label: string;
  value: string;
};

export type ModelSpecItem = {
  title: string;
  image: string;
  imageAlt: string;
  specs: ModelSpec[];
  cta: CtaData;
};

export type ModelSpecCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  items: ModelSpecItem[];
};

export default function ModelSpecCards({
  id,
  title,
  description,
  items,
}: ModelSpecCardsProps) {
  return (
    <section id={id}>
      <SectionHeading
        centered
        title={title}
        classNames="container mb-0!"
        descriptionElement={
          <div
            className="paragraph mx-auto mt-5 text-[#1e1e1e] *:text-center! *:text-[14px]! sm:w-[70%] md:mt-[30px] md:w-[50%] md:*:text-[18px]!"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        }
      />

      <div className="mt-17 w-full overflow-x-clip *:select-none md:mt-[55px]">
        <ModelSpecCardsContainer id={id || 'model-spec-cards'} items={items} />
      </div>
    </section>
  );
}
