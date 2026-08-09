'use client';
import { Marquee, MarqueeContent } from '@/components/ui/shadcn-io/marquee';
import MarqueeGalleryItem from './marquee-gallery-item';
import { useState } from 'react';
import { MarqueeCard } from '../marquee-gallery';

export default function MarqueeGalleryRows({
  topRow,
  bottomRow,
}: {
  topRow: MarqueeCard[];
  bottomRow: MarqueeCard[];
}) {
  const [isPlaying, setIsPlaying] = useState(true);
  return (
    <Marquee
      onMouseLeave={() => setIsPlaying(true)}
      onMouseEnter={() => setIsPlaying(false)}
    >
      <MarqueeContent
        play={isPlaying}
        pauseOnHover={false}
        className="marquee-content mb-4 md:pt-10"
      >
        {topRow.map((item, index) => (
          <MarqueeGalleryItem
            className="origin-bottom"
            key={index}
            data={item}
          />
        ))}
      </MarqueeContent>

      <MarqueeContent
        direction="right"
        play={isPlaying}
        pauseOnHover={false}
        className="marquee-content msd:-smt-10 gap-0 md:pb-10"
      >
        {bottomRow.map((item, index) => (
          <MarqueeGalleryItem className="origin-top" key={index} data={item} />
        ))}
      </MarqueeContent>
    </Marquee>
  );
}
