import SectionHeading from '@/components/general/section-heading';
import PhotoGridMobile from './components/photo-grid-mobile';
import PhotoGridDesktop from './components/photo-grid-desktop';
import { SectionBaseProps } from '@/types/section';

export type PhotoGridProps = SectionBaseProps & {
  title: string;
  description1: string;
  description2: string;
  images: string[];
  mobileImages: string[];
};

export default function PhotoGrid({
  id,
  title,
  description1,
  description2,
  images,
  mobileImages,
}: PhotoGridProps) {
  const galleryId = id ?? 'local-gallery';

  if (!images.length && !mobileImages.length) return null;

  return (
    <section id={id}>
      <SectionHeading classNames="container" title={title} />

      <PhotoGridMobile
        id={galleryId}
        videoImages={images}
        mobileImages={mobileImages}
        description={description1}
      />

      <PhotoGridDesktop
        id={galleryId}
        videoImages={images}
        mobileImages={mobileImages}
        description1={description1}
        description2={description2}
      />
    </section>
  );
}
