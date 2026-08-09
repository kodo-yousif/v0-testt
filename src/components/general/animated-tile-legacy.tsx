import CustomImage from '@/components/general/custom-image';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const globalUsedImages = new Set<string>();

export function AnimatedTile({
  images,
  className,
  interval = 5000,
}: {
  images: string[];
  className: string;
  interval?: number;
}) {
  const [current, setCurrent] = useState(images[0]);
  const localRef = useRef(current);

  useEffect(() => {
    const pickNew = () => {
      // remove old from global registry
      globalUsedImages.delete(localRef.current);

      // pick new image that is not currently used anywhere
      const pool = images.filter(img => !globalUsedImages.has(img));

      const next = pool[Math.floor(Math.random() * pool.length)];

      // mark as used
      globalUsedImages.add(next);

      localRef.current = next;
      setCurrent(next);
    };

    pickNew(); // initialize
    const id = setInterval(pickNew, interval);

    return () => {
      clearInterval(id);
      globalUsedImages.delete(localRef.current);
    };
  }, [images, interval]);

  return (
    <div className={className}>
      <div className="relative size-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }} // new image comes from bottom
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <div className="absolute w-full pt-2 text-center opacity-25">
              {current}
            </div>
            <CustomImage
              alt="image gallery"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
