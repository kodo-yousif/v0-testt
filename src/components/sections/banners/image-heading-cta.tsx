import CustomImage from '@/components/general/custom-image';
import CtaButton, {
  CtaData,
} from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';

export type ImageHeadingCtaProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  cta: CtaData;
};

export default function ImageHeadingCta({
  id,
  title,
  description,
  image,
  mobileImage,
  cta,
}: ImageHeadingCtaProps) {
  return (
    <section id={id} className="initial-section-separated">
      <CustomImage
        src={image}
        mobileSrc={mobileImage}
        priority
        fetchPriority="high"
        className="aspect-440/332 w-full md:aspect-1920/655"
      />
      <div className="standard-padding container flex flex-col items-center">
        <h1
          className="banner-heading-style-1 mt-4!"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <div
          dangerouslySetInnerHTML={{ __html: description }}
          className="banner-description-style-1 md:max-w-[80%]"
        />

        {cta && <CtaButton cta={cta} className="mt-7 text-[15px] font-light" />}
      </div>
    </section>
  );
}
