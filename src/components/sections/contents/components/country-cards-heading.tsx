import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import { Fragment } from 'react';

export default function CountryCardsHeading({
  title,
  image,
  description,
  mobileImage,
}: {
  title: string;
  image: string;
  description: string;
  mobileImage: string;
}) {
  return (
    <Fragment>
      <div className="flex items-start justify-between gap-2">
        <SectionHeading
          noPadding
          title={title}
          classNames="[&_.title]:max-w-full! [&_.title-wrapper]:max-w-[90%]! flex-1"
          descriptionElement={
            <div className="mt-7 hidden items-start gap-4 md:flex 2xl:gap-8">
              <div
                className="paragraph"
                dangerouslySetInnerHTML={{ __html: description }}
              />
              <CustomImage
                alt={title}
                src={image}
                mobileSrc={mobileImage}
                className="h-auto w-60 shrink-0 translate-y-1"
              />
            </div>
          }
        />
        <CustomImage
          alt={title}
          src={image}
          mobileSrc={mobileImage}
          className="h-auto w-[111px] shrink-0 translate-y-2 md:hidden"
        />
      </div>
      <div
        className="paragraph md:hidden"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </Fragment>
  );
}
