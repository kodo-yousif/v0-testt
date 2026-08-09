'use client';

import { NAVIGATION_SCROLL_OFFSET } from '@/lib/configs';
import { cn } from '@/lib/utils';
import { useBlackNavigation } from '@/store/use-black-navigation';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ReactNode, useEffect, useState } from 'react';

export default function StickyNavbar({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const [isHidden, setIsHidden] = useState(true);
  const { setForceBlack } = useBlackNavigation();

  useMotionValueEvent(scrollY, 'change', latest => {
    const previous = scrollY.getPrevious() ?? 0;
    const diff = latest - previous;
    const threshold = 6;

    if (latest < NAVIGATION_SCROLL_OFFSET) {
      setIsHidden(true);
      return;
    }

    if (diff > threshold) {
      setIsHidden(true);
      return;
    }

    // scrolling up => show
    if (diff < -threshold) {
      setIsHidden(false);
    }
  });

  useEffect(() => {
    const handleScroll = () => {
      setForceBlack(window.scrollY > NAVIGATION_SCROLL_OFFSET);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      setForceBlack(false);
    };
  }, [setForceBlack]);

  return (
    <motion.header
      initial={false}
      animate={{ y: isHidden ? '-100%' : '0%' }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className={cn('fixed inset-x-0 top-0 z-600 bg-white py-2', {
        shadow: !isHidden,
      })}
    >
      {children}
    </motion.header>
  );
}
