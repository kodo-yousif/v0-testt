'use client';

import CustomImage from '@/components/general/custom-image';
import SectionHeading from '@/components/general/section-heading';
import ProfileCard from './components/profile-card';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PreloadImages from '@/components/general/preload-images';
import { SectionBaseProps } from '@/types/section';

export type Profile = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

const SLIDE_INTERVAL = 10000;

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export type ProfileSliderProps = SectionBaseProps & {
  title: string;
  description: string;
  profiles: Profile[];
};

export default function ProfileSlider({
  id,
  title,
  description,
  profiles,
}: ProfileSliderProps) {
  const [mobileImages, setMobileImages] = useState([0, 1]);
  const [desktopImages, setDesktopImages] = useState([0, 1, 2]);

  const prevMobile = useRef([0, 1]);
  const prevDesktop = useRef([0, 1, 2]);
  const [isVisible, setIsVisible] = useState(true);

  const cards = profiles;

  const incrementMessage = useCallback(
    (setNewArray: typeof setMobileImages, prevRef: typeof prevMobile) => {
      setNewArray(state => {
        prevRef.current = [...state];
        const arr = [...state];

        const min = Math.min(...arr);
        const max = Math.max(...arr);

        const index = arr.indexOf(min);

        arr[index] = max + 1;

        return [...arr];
      });
    },
    []
  );

  const decrementMessage = useCallback(
    (setNewArray: typeof setMobileImages, prevRef: typeof prevMobile) => {
      setNewArray(state => {
        prevRef.current = [...state];
        const arr = [...state];

        const min = Math.min(...arr);
        const max = Math.max(...arr);

        const index = arr.indexOf(max);

        arr[index] = min - 1;

        return [...arr];
      });
    },
    []
  );

  useEffect(() => {
    const handler = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', handler);
    return () => document.removeEventListener('visibilitychange', handler);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const id = setTimeout(() => {
      incrementMessage(setMobileImages, prevMobile);
      incrementMessage(setDesktopImages, prevDesktop);
    }, SLIDE_INTERVAL);

    return () => {
      clearTimeout(id);
    };
  }, [incrementMessage, mobileImages, desktopImages, isVisible]);

  return (
    <section id={id} className="container overflow-hidden">
      <PreloadImages images={profiles.map(p => p.image)} />
      <SectionHeading title={title} description={description} />

      <div className="standard-padding">
        <div className="relative hidden h-175 w-full md:inline-block">
          <div className="absolute bottom-10 left-4 flex gap-10">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => decrementMessage(setDesktopImages, prevDesktop)}
              className="flex size-[35px] cursor-pointer items-center justify-center bg-[#c72123] text-white transition duration-300 disabled:cursor-default disabled:bg-[#edecec] disabled:text-black"
            >
              <ArrowLeft className="size-5" />
            </button>

            <button
              type="button"
              aria-label="Next slide"
              onClick={() => incrementMessage(setDesktopImages, prevDesktop)}
              className="flex size-[35px] cursor-pointer items-center justify-center bg-[#c72123] text-white transition duration-300 disabled:cursor-default disabled:bg-[#edecec] disabled:text-black"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
          <div className="absolute top-0 right-[10%] size-fit xl:top-[10%]">
            <div className="relative flex h-55 w-125 flex-col justify-end">
              <CustomImage
                StaticIImage
                alt="Quotation image"
                src="/general-use/quotation.avif"
                className="absolute bottom-6 left-56 -z-10 h-[125%] w-fit rotate-180 opacity-4 invert *:object-contain"
              />
              <AnimatePresence mode="wait">
                <ProfileCard
                  index={desktopImages[0]}
                  prevIndex={prevDesktop.current[0]}
                  key={`desktop-${desktopImages[0]}`}
                  data={cards[mod(desktopImages[0], cards.length)]}
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute top-1/2 left-10 size-fit -translate-y-1/2">
            <div className="relative flex h-55 w-150 flex-col justify-end">
              <CustomImage
                StaticIImage
                alt="Quotation image"
                src="/general-use/quotation.avif"
                className="absolute bottom-1/2 -left-10 -z-10 h-[125%] w-fit opacity-4 invert *:object-contain"
              />
              <AnimatePresence mode="wait">
                <ProfileCard
                  index={desktopImages[1]}
                  prevIndex={prevDesktop.current[1]}
                  key={`desktop-${desktopImages[1]}`}
                  data={cards[mod(desktopImages[1], cards.length)]}
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute right-1 bottom-1 size-fit">
            <div className="relative flex h-55 w-125 flex-col justify-end">
              <CustomImage
                StaticIImage
                alt="Quotation image"
                src="/general-use/quotation.avif"
                className="absolute bottom-1/4 left-[70px] -z-10 h-[125%] w-fit rotate-x-180 opacity-4 invert *:object-contain"
              />
              <AnimatePresence mode="wait">
                <ProfileCard
                  index={desktopImages[2]}
                  prevIndex={prevDesktop.current[2]}
                  key={`desktop-${desktopImages[2]}`}
                  data={cards[mod(desktopImages[2], cards.length)]}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10 pt-2 md:hidden">
          <div className="relative flex h-55 flex-col justify-end">
            <CustomImage
              StaticIImage
              alt="Quotation image"
              src="/general-use/quotation.avif"
              className="absolute right-0 bottom-4 -z-10 h-[calc(100%-16px)] w-fit rotate-180 opacity-4 invert *:object-contain"
            />
            <AnimatePresence mode="wait">
              <ProfileCard
                index={mobileImages[0]}
                key={`mobile-${mobileImages[0]}`}
                prevIndex={prevMobile.current[0]}
                data={cards[mod(mobileImages[0], cards.length)]}
              />
            </AnimatePresence>
          </div>
          <div className="relative flex h-55 flex-col justify-end">
            <CustomImage
              StaticIImage
              alt="Quotation image"
              src="/general-use/quotation.avif"
              className="absolute right-0 bottom-0 left-0 -z-10 h-[calc(100%-16px)] w-fit opacity-4 invert *:object-contain"
            />
            <AnimatePresence mode="wait">
              <ProfileCard
                reverse
                index={mobileImages[1]}
                key={`mobile-${mobileImages[1]}`}
                prevIndex={prevMobile.current[1]}
                data={cards[mod(mobileImages[1], cards.length)]}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
