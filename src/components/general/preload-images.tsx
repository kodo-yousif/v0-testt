import { StaticSectionProps } from '@/lib/cms/types';
import CustomImage from './custom-image';

type Props = {
  images: string[] | StaticSectionProps[];
};

export default function PreloadImages({ images }: Props) {
  return (
    <div className="hidden">
      {images.map((src, idx) => (
        <CustomImage
          priority
          src={src}
          fetchPriority="auto"
          key={typeof src === 'string' ? src : idx}
        />
      ))}
    </div>
  );
}
