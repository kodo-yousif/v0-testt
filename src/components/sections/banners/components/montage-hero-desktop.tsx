/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

// @ts-ignore
import './montage-hero-desktop.css';
import { cn } from '@/lib/utils';
import {
  cardVariants,
  columnVariants,
  imageProps,
  textVariant,
} from './montage-hero-animations';
import { motion } from 'framer-motion';
import { desktopColumns } from './montage-hero-constants';
import { TransitionedImages } from '@/components/general/transitioned-images';
import getRandomTime from '@/lib/get-random-time';

type Props = {
  id?: string;
  data: string[];
  title?: string;
  subTitle?: string;
};

const MontageHeroDesktop = ({ data, id = '', subTitle, title }: Props) => {
  let counterIndex = 0;
  return (
    <div className="hidden md:block">
      <div className="absolute top-[-2px] left-0 z-10 h-[150px] w-full bg-linear-to-b from-white via-white/20 to-transparent" />
      <motion.div
        animate="show"
        initial="hidden"
        className="relative container flex aspect-1634/775 gap-3.5 px-4 2xl:px-0"
      >
        <motion.div
          animate="show"
          initial="hidden"
          variants={textVariant}
          className="absolute top-[52%] left-1/2 z-10 w-[50%] -translate-x-1/2 text-center"
        >
          <h1
            dangerouslySetInnerHTML={{ __html: title || '' }}
            className="text-[4vw] font-normal text-[#1e1e1e] uppercase xl:text-[56px]"
          />

          <div
            className="paragraph mt-5 font-light *:text-center! *:text-[1.86vw]! *:text-[#1e1e1e] *:xl:text-[26px]!"
            dangerouslySetInnerHTML={{ __html: subTitle || '' }}
          />
        </motion.div>
        {new Array(Object.keys(desktopColumns).length)
          .fill('col')
          .map((col, idx) => (
            <div key={col + '-' + idx} className="flex flex-1 flex-col">
              <motion.div
                variants={columnVariants}
                className="relative z-10 flex flex-1 origin-bottom flex-col gap-[15px]"
              >
                {
                  // @ts-ignore
                  new Array(desktopColumns['col' + '-' + idx].total)
                    .fill('-')
                    .map((item, index) => (
                      <motion.div
                        layout
                        animate="show"
                        initial="hidden"
                        variants={cardVariants}
                        key={col + '-' + item + index}
                        style={{
                          aspectRatio:
                            index === 0 &&
                            // @ts-ignore
                            desktopColumns['col' + '-' + idx].initialAspect,
                        }}
                        className={cn(
                          'image-card relative aspect-168/206 w-full shrink-0',
                          {
                            'bg-[linear-gradient(to_top,#D9D9D9_0%,#F0F0F0_48%,#FFFFFF_100%)]':
                              index == 0,
                          }
                        )}
                      >
                        {index !== 0 && (
                          <TransitionedImages
                            id={id}
                            images={data}
                            hasTransition={false}
                            imageProps={imageProps}
                            initialIndex={counterIndex++}
                            className="relative size-full"
                            interval={getRandomTime(6, 30)}
                          />
                        )}
                      </motion.div>
                    ))
                }
              </motion.div>
              <div className="flex flex-1 justify-center">
                <div
                  style={{
                    // @ts-ignore
                    marginTop: desktopColumns['col' + '-' + idx].lineMargin,
                    // @ts-ignore
                    height: desktopColumns['col' + '-' + idx].lineHeight,
                    // @ts-ignore
                    opacity: desktopColumns['col' + '-' + idx].lineOpacity,
                  }}
                  className="vertical-dash"
                />
              </div>
            </div>
          ))}
      </motion.div>
    </div>
  );
};

export default MontageHeroDesktop;
