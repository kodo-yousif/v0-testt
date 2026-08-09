'use client';

import { useEffect } from 'react';

export function useImageMap() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const img = document.querySelector(
      'img[usemap]'
    ) as HTMLImageElement | null;
    if (!img) return;

    const init = async () => {
      const mod = await import('image-map-resizer');
      mod.default();
    };

    if (img.complete) {
      init();
    } else {
      img.addEventListener('load', init, { once: true });
    }
  }, []);
}
