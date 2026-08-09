import { Fragment } from 'react';
import { SectionBaseProps } from '@/types/section';
import CountryCardsHeading from './components/country-cards-heading';
import CountryCard, { CountryCardData } from './components/country-card';

export type CountryCardsProps = SectionBaseProps & {
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  items: CountryCardData[];
};

export default function CountryCards({
  id,
  title,
  description,
  image,
  mobileImage,
  items,
}: CountryCardsProps) {
  return (
    <section id={id} className="standard-padding container">
      <CountryCardsHeading
        title={title}
        image={image}
        description={description}
        mobileImage={mobileImage}
      />

      <div className="mt-7 flex w-full flex-col gap-8 lg:mt-10 lg:flex-row lg:justify-between 2xl:gap-11!">
        {items.map((country, index) => (
          <Fragment key={country.title + index}>
            <CountryCard {...country} />
            <div className="relative hidden w-1 last:hidden lg:block">
              <div className="absolute top-1/2 h-75! w-px -translate-y-1/2 bg-black" />
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
