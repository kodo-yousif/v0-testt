/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect } from 'react';

export const UZBEKISTAN_METRIKA_ID = 104018179;

type YmFn = ((...args: unknown[]) => void) & { a?: unknown[]; l?: number };

declare global {
  interface Window {
    ym?: ((...args: unknown[]) => void) & { a?: unknown[]; l?: number };
  }
}

export default function YandexMetrika() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hostname === 'localhost') return;

    const existingScript = document.querySelector(
      `script[src="https://mc.yandex.ru/metrika/tag.js?id=${UZBEKISTAN_METRIKA_ID}"]`
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://mc.yandex.ru/metrika/tag.js?id=${UZBEKISTAN_METRIKA_ID}`;
      document.head.appendChild(script);
    }

    if (typeof window?.ym !== 'function') {
      const ymStub: YmFn = function (...args: unknown[]) {
        ymStub.a = ymStub.a || [];
        ymStub.a.push(args);
      };
      ymStub.l = 1 * Date.now();
      window.ym = ymStub;
    }

    const ym = window?.ym;
    if (!ym) {
      return;
    }

    ym(UZBEKISTAN_METRIKA_ID, 'init', {
      ssr: true,
      webvisor: true,
      clickmap: true,
      referrer: document.referrer,
      url: window.location.href,
      accurateTrackBounce: true,
      trackLinks: true,
    });
  }, []);

  if (typeof window === 'undefined') return false;
  if (window.location.hostname === 'localhost') return false;

  return (
    <noscript>
      <div>
        <img
          alt=""
          src={`https://mc.yandex.ru/watch/${UZBEKISTAN_METRIKA_ID}`}
          style={{ position: 'absolute', left: '-9999px' }}
        />
      </div>
    </noscript>
  );
}
