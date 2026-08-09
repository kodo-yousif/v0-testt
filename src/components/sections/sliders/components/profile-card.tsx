import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import { FunctionComponent } from 'react';
import { motion } from 'framer-motion';
import { Profile } from '../profile-slider';

interface CardProps {
  index: number;
  reverse?: boolean;
  prevIndex: number;
  data: Profile;
}

const ProfileCard: FunctionComponent<CardProps> = ({
  data,
  reverse,
  index,
  prevIndex,
}) => {
  const direction = index > prevIndex ? 1 : -1;
  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: 40 * direction }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 * direction }}
      transition={{
        duration: 1,
        ease: 'linear',
      }}
      className={cn('mt-3 flex items-end gap-8 sm:gap-[45px] md:max-w-150', {
        'flex-row-reverse': reverse,
      })}
    >
      <div className="relative z-20 aspect-square w-[30%] shrink-0 sm:w-[20%] md:w-[177px]">
        <CustomImage src={data.image} alt={data.title} />
      </div>

      {/* Everything inside here animates EXCEPT the red line */}
      <div
        className={cn('flex flex-col transition-none', {
          'items-end text-right': reverse,
        })}
      >
        <motion.div
          transition={{ duration: 1 }}
          animate={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 20 * direction }}
          dangerouslySetInnerHTML={{ __html: data.title }}
          className="text-[16px] text-[#464646] sm:text-[26px]"
        />

        <motion.div
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.05 }}
          initial={{ opacity: 0, x: 20 * direction }}
          dangerouslySetInnerHTML={{ __html: data.subtitle }}
          className="mt-1 text-[12px] font-light text-[#9e9e9e] sm:text-[18px]"
        />

        <motion.div
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          initial={{ opacity: 0, x: 20 * direction }}
          dangerouslySetInnerHTML={{ __html: data.description }}
          className="mt-2 text-[10px] font-light text-[#1e1e1e] sm:text-[14px] md:mt-5"
        />

        <div className="mt-2 h-[2px] w-[98%] bg-[#ff2a2a] transition-none!" />
      </div>
    </motion.div>
  );
};

export default ProfileCard;
