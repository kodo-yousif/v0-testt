import SectionHeading from '@/components/general/section-heading';
import RectangularGridMobile from './components/rectangular-grid-mobile';
import RectangularGridDesktop from './components/rectangular-grid-desktop';
import { deterministicShuffle } from '@/lib/deterministic-shuffle';
import { SectionBaseProps } from '@/types/section';

export type RectangularGridProps = SectionBaseProps & {
  title: string;
  description: string;
  videoImages: string[];
  squareImages: string[];
  mobileImages: string[];
};

export default function RectangularGrid({
  id,
  title,
  description,
  videoImages,
  squareImages,
  mobileImages,
}: RectangularGridProps) {
  const galleryId = id ?? 'rectangular-grid';
  const allImages = deterministicShuffle(
    [...videoImages, ...squareImages, ...mobileImages],
    galleryId
  );

  if (!allImages.length) return null;

  return (
    <section id={id}>
      <SectionHeading classNames="container" title={title} />

      <RectangularGridMobile
        id={galleryId}
        allImages={allImages}
        videoImages={videoImages}
        mobileImages={mobileImages}
        squareImages={squareImages}
        description={description}
      />

      <RectangularGridDesktop
        id={galleryId}
        allImages={allImages}
        videoImages={videoImages}
        mobileImages={mobileImages}
        squareImages={squareImages}
        description={description}
      />
    </section>
  );
}
