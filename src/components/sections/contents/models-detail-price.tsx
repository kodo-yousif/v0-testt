import SectionHeading from '@/components/general/section-heading';
import ToyotaButton from '@/components/general/toyota-button';
import ModelsPriceCards from './components/models-price-cards';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';

export interface LearnMoreItem {
  title: string;
  subTitle: string;
  url: string;
  icon: string;
  image: string;
}

export type ModelsDetailPriceProps = SectionBaseProps & {
  title: string;
  description: string;
  cta: CtaData;
  items: LearnMoreItem[];
};

export default function ModelsDetailPrice({
  id,
  title,
  description,
  cta,
  items,
}: ModelsDetailPriceProps) {
  return (
    <section id={id} className="container">
      <SectionHeading title={title} />
      <div className="standard-padding">
        <ModelsPriceCards items={items} />
        <p
          className="paragraph"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        {cta && (
          <div className="mt-12 flex justify-center md:mt-7">
            <CtaButton cta={cta}>
              <ToyotaButton
                text={cta.text ?? ''}
                className="text-[15px]! font-light md:text-[16px]!"
              />
            </CtaButton>
          </div>
        )}
      </div>
    </section>
  );
}
