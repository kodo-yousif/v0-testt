'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Spinner } from '@/components/ui/spinner';

export default function NavigationLoader() {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      setIsNavigating(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (isNavigating) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isNavigating]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#')) return;

      // Only handle internal navigation
      if (href.startsWith('/') || href.startsWith(window.location.origin)) {
        try {
          const url = new URL(href, window.location.origin);
          if (url.pathname !== pathname) {
            setIsNavigating(true);
          }
        } catch {
          // invalid URL, ignore
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [pathname]);

  return (
    <>
      {/* Preload the Toyota icon so it's ready before the loader appears */}
      <Image
        width={100}
        height={70}
        priority
        alt=""
        aria-hidden="true"
        src="/toyota-icon.avif"
        className="hidden"
      />
      {isNavigating && (
        <div className="fixed inset-0 z-9999999 h-dvh w-full bg-white">
          <div className="flex h-full w-full animate-pulse flex-col items-center justify-center gap-8">
            <Image
              width={100}
              height={70}
              priority
              alt="Toyota icon"
              src="/toyota-icon.avif"
              className="h-auto w-37.5 invert-100"
            />
            <Spinner className="size-12.5 text-primary" />
          </div>
        </div>
      )}
    </>
  );
}
