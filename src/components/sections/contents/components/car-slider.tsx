'use client';
import CustomImage from '@/components/general/custom-image';
import { PointerEvent, useCallback, useEffect, useRef } from 'react';

const MIN_PERCENTAGE = 0.12;
const MAX_PERCENTAGE = 0.88;

export default function CarSlider() {
  const carRef = useRef<HTMLPictureElement | null>(null);
  const paperRef = useRef<HTMLDivElement | null>(null);
  const isDragging = useRef(false);

  const updatePaperPosition = useCallback(
    (event: PointerEvent<HTMLPictureElement> | undefined = undefined) => {
      if (!carRef.current || !paperRef.current) return;

      const { width, left } = carRef.current.getBoundingClientRect();

      const [minX, maxX] = [
        left + width * MIN_PERCENTAGE,

        left + width * MAX_PERCENTAGE,
      ];

      let xPlacement;

      if (event === undefined) xPlacement = maxX;
      else xPlacement = Math.min(Math.max(event.clientX, minX), maxX);

      paperRef.current.style.width = `${xPlacement}px`;

      paperRef.current.style.opacity = '1';
    },

    []
  );

  const handlePointerDown = () => {
    isDragging.current = true;
  };

  useEffect(() => {
    const handlePointerMove = (e: globalThis.PointerEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      updatePaperPosition({
        clientX: e.clientX,
      } as PointerEvent<HTMLPictureElement>);
    };

    const handlePointerUp = () => {
      isDragging.current = false;
    };

    const handleResize = () => updatePaperPosition();

    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('resize', handleResize);

    updatePaperPosition();

    return () => {
      window.removeEventListener('resize', handlePointerUp);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [updatePaperPosition]);

  return (
    <div className="relative flex h-[35vw]! max-h-137.5 w-full touch-none items-center justify-center overflow-hidden bg-white select-none">
      <div
        ref={paperRef}
        className="absolute left-0 z-10 flex h-full w-0 items-center justify-end bg-white opacity-0"
      >
        <div
          className="relative h-[88%] w-auto shrink-0 translate-x-1/2 cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
        >
          <CustomImage
            StaticIImage
            alt="paper"
            src="/general-use/paper.avif"
            className="pointer-events-none h-full w-auto translate-y-[6%] *:object-contain"
          />
        </div>
      </div>

      <CustomImage
        StaticIImage
        ref={carRef}
        alt="toyota-paper"
        src="/general-use/toyota-paper.avif"
        className="pointer-events-none h-auto w-[80vw] translate-x-[-3.8%] object-cover object-center lg:w-250 2xl:w-375"
      />
    </div>
  );
}
