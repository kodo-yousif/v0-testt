import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ToyotaButton from '@/components/general/toyota-button';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';

type ImageLinkCardItem = {
  title: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  cta: CtaData;
};

export type ImageLinkCardsProps = SectionBaseProps & {
  title: string;
  items: ImageLinkCardItem[];
};

export default function ImageLinkCards({
  id,
  title,
  items,
}: ImageLinkCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <SectionHeading noPadding title={title} />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-[30px]">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col bg-white shadow-[0.78px_13.99px_21.91px_0_rgba(56,56,56,0.17)] md:shadow-[0.86px_15.56px_24.37px_0_rgba(56,56,56,0.17)]"
          >
            <div className="aspect-471/226 w-full shrink-0">
              <CustomImage
                src={item.image}
                mobileSrc={item.mobileImage}
                alt={item.imageAlt}
              />
            </div>
            <div className="h-[6.1px] w-1/2 bg-primary md:h-[7.32px]" />
            <div className="flex flex-col items-center gap-6 px-6 py-8 md:gap-8 md:py-10">
              <h3
                className="toyota-book text-center text-[23.67px] md:text-[28.4px]"
                dangerouslySetInnerHTML={{ __html: item.title }}
              />
              <CtaButton cta={item.cta}>
                <ToyotaButton
                  variant="outline"
                  text={item.cta.text ?? ''}
                  className="min-w-0! border-black! px-10"
                />
              </CtaButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
