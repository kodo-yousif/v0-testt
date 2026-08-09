'use client';

import DiscreteProgressBar from '@/components/progress-bar/discrete-progress-bar';
import { getCarouselApi } from '@/lib/carousel-registry';
import { useEffect, useState } from 'react';

export default function NewsSliderProgressBar({ id }: { id: string }) {
  const [totalNodes, setTotalNodes] = useState(0);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      if (!id) return;

      const api = getCarouselApi(id);
      if (!api) return;

      setTotalNodes(api?.slideNodes()?.length || 0);

      const updateIndex = () => {
        setActiveIndex(api.selectedScrollSnap());
      };
      api.on('select', updateIndex);
      updateIndex();
    }, 200);
  }, [id]);

  return (
    <div className="my-0.5 flex w-full justify-center md:mt-2">
      <div className="h-0.5 w-full max-w-[80%] md:max-w-125">
        <DiscreteProgressBar
          activeIndex={activeIndex}
          numberOfItems={totalNodes}
        />
      </div>
    </div>
  );
}
