import SectionHeading from '@/components/general/section-heading';
import CountryMapMobile from './components/country-map-mobile';
import CustomImage from '@/components/general/custom-image';
import CountryMapDesktop from './components/country-map-desktop';
import { CtaData } from '@/components/sections/components/cta-button';
import { SectionBaseProps } from '@/types/section';

export const countriesData = [
  {
    data: [4, 4, 5],
    name: 'Uzbekistan',
    image: '/general-use/uz-land.avif',
    flag: '/general-use/uz-flag.avif',
  },
  {
    data: [5, 1, 2],
    name: 'Tajikistan',
    image: '/general-use/taj-land.avif',
    flag: '/general-use/taj-flag.avif',
  },
  {
    data: [6, 2, 3],
    name: 'Turkmenistan',
    image: '/general-use/tur-land.avif',
    flag: '/general-use/tur-flag.avif',
  },
] as const;

export type CountryMapProps = SectionBaseProps & {
  title: string;
  description: string;
  ctas: CtaData[];
};

export default function CountryMap({
  id,
  title,
  description,
  ctas,
}: CountryMapProps) {
  return (
    <section id={id} className="container">
      <SectionHeading
        title={title}
        descriptionElement={
          <div className="mt-7 flex items-start gap-4">
            <div
              className="paragraph text-justify"
              dangerouslySetInnerHTML={{ __html: description }}
            />
            <CustomImage
              StaticIImage
              src="/general-use/flags.avif"
              className="hidden aspect-240/86 w-60 shrink-0 lg:block"
            />
          </div>
        }
      />

      <div className="standard-padding">
        <CountryMapMobile ctas={ctas} />
        <CountryMapDesktop ctas={ctas} />
      </div>
    </section>
  );
}
