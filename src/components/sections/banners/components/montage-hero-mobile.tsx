'use client';

import { motion } from 'framer-motion';
import {
  cardVariants,
  columnVariants,
  imageProps,
  textVariant,
} from './montage-hero-animations';

import { TransitionedImages } from '@/components/general/transitioned-images';
import getRandomTime from '@/lib/get-random-time';

type Props = {
  id?: string;
  data: string[];
  title?: string;
  subTitle?: string;
};

const MontageHeroMobile = ({ data, subTitle, title, id = '' }: Props) => {
  return (
    <div className="md:hidden">
      <div className="absolute top-[-10px] z-10 h-[150px] w-full bg-linear-to-b from-white via-white/20 to-transparent" />

      <motion.div
        animate="show"
        initial="hidden"
        className="relative container mx-10 mt-10 flex w-[calc(100vw-32px)] gap-2.5"
      >
        {/* COLUMN 1 */}
        <motion.div
          variants={columnVariants}
          className="relative flex flex-1 shrink-0 origin-bottom flex-col gap-2.5"
        >
          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="relative aspect-123/70 w-full bg-[#d9d9d9]"
          >
            <div className="absolute top-[-5px] z-10 h-3/4 w-full bg-linear-to-b from-white to-transparent" />
          </motion.div>

          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="image-card relative aspect-123/151 w-full"
          >
            <TransitionedImages
              id={id}
              images={data}
              hasTransition={false}
              imageProps={imageProps}
              initialIndex={5}
              interval={getRandomTime(6, 30)}
              className="relative aspect-123/151 w-full"
            />
          </motion.div>
          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="image-card relative aspect-123/151 w-full"
          >
            <TransitionedImages
              id={id}
              images={data}
              hasTransition={false}
              imageProps={imageProps}
              initialIndex={0}
              interval={getRandomTime(6, 30)}
              className="relative aspect-123/151 w-full"
            />
          </motion.div>
        </motion.div>

        {/* COLUMN 2 */}
        <motion.div
          variants={columnVariants}
          className="relative flex flex-1 shrink-0 origin-bottom flex-col gap-2.5"
        >
          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="relative aspect-123/110 w-full bg-[#d9d9d9]"
          >
            <div className="absolute top-[-5px] z-10 h-3/4 w-full bg-linear-to-b from-white to-transparent" />
          </motion.div>

          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="image-card relative aspect-123/151 w-full"
          >
            <TransitionedImages
              id={id}
              images={data}
              hasTransition={false}
              imageProps={imageProps}
              initialIndex={6}
              interval={getRandomTime(6, 30)}
              className="relative aspect-123/151 w-full"
            />
          </motion.div>
          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="image-card relative aspect-123/151 w-full"
          >
            <TransitionedImages
              id={id}
              images={data}
              hasTransition={false}
              imageProps={imageProps}
              initialIndex={2}
              interval={getRandomTime(6, 30)}
              className="relative aspect-123/151 w-full"
            />
          </motion.div>
        </motion.div>

        {/* COLUMN 3 */}
        <motion.div
          variants={columnVariants}
          className="relative flex flex-1 shrink-0 origin-bottom flex-col gap-2.5"
        >
          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="relative aspect-123/70 w-full bg-[#d9d9d9]"
          >
            <div className="absolute top-[-5px] z-10 h-3/4 w-full bg-linear-to-b from-white to-transparent" />
          </motion.div>

          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="image-card relative aspect-123/151 w-full"
          >
            <TransitionedImages
              id={id}
              images={data}
              hasTransition={false}
              imageProps={imageProps}
              initialIndex={7}
              interval={getRandomTime(6, 30)}
              className="relative aspect-123/151 w-full"
            />
          </motion.div>
          <motion.div
            layout
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="image-card relative aspect-123/151 w-full"
          >
            <TransitionedImages
              id={id}
              images={data}
              hasTransition={false}
              imageProps={imageProps}
              initialIndex={8}
              interval={getRandomTime(6, 30)}
              className="relative aspect-123/151 w-full"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div animate="show" initial="hidden" variants={textVariant}>
        <motion.h2
          layout
          animate="show"
          initial="hidden"
          variants={cardVariants}
          dangerouslySetInnerHTML={{ __html: title || '' }}
          className="standard-padding mt-7 text-center text-[36px] font-light uppercase"
        />

        <motion.div
          animate="show"
          initial="hidden"
          variants={cardVariants}
          className="paragraph *:mt-6 *:text-center! *:text-[16px]!"
          dangerouslySetInnerHTML={{ __html: subTitle || '' }}
        />
      </motion.div>

      <div className="inset-0 mt-6 h-0.5 bg-linear-to-r from-black/15 to-black/0"></div>
    </div>
  );
};

export default MontageHeroMobile;
