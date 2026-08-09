import MontageHeroMobile from './components/montage-hero-mobile';
import MontageHeroDesktop from './components/montage-hero-desktop';
import PreloadImages from '@/components/general/preload-images';
import { SectionBaseProps } from '@/types/section';

export type MontageHeroProps = SectionBaseProps & {
  title: string;
  subtitle: string;
  images: string[];
};

export default function MontageHero({
  id,
  title,
  subtitle,
  images,
}: MontageHeroProps) {
  return (
    <section
      id={id}
      className="relative mt-20 w-full max-w-full overflow-hidden md:mt-22! xl:mt-36! [&_.image-card]:shadow-[0.68px_12.21px_19.14px_0_rgba(56,56,56,0.17)]! md:[&_.image-card]:shadow-none!"
    >
      <PreloadImages images={images} />

      <MontageHeroMobile
        data={images}
        id={id}
        title={title}
        subTitle={subtitle}
      />
      <MontageHeroDesktop
        data={images}
        id={id}
        title={title}
        subTitle={subtitle}
      />
    </section>
  );
}
