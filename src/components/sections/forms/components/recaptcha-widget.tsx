'use client';

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { useEnv } from '@/contexts/env-context';

type RecaptchaWidgetProps = {
  onToken: (token: string) => void;
};

export type RecaptchaWidgetHandle = {
  reset: () => void;
};

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
          theme?: 'light' | 'dark';
        }
      ) => number;
      reset: (widgetId?: number) => void;
      getResponse: (widgetId?: number) => string;
    };
    onTcaRecaptchaLoad?: () => void;
  }
}

const SCRIPT_URL =
  'https://www.google.com/recaptcha/api.js?onload=onTcaRecaptchaLoad&render=explicit';

let scriptLoadPromise: Promise<void> | null = null;

function loadRecaptchaScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.grecaptcha) return Promise.resolve();
  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise<void>(resolve => {
    window.onTcaRecaptchaLoad = () => resolve();
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  });
  return scriptLoadPromise;
}

const GoogleRecaptcha = forwardRef<
  RecaptchaWidgetHandle,
  { siteKey: string; onToken: (t: string) => void }
>(function GoogleRecaptcha({ siteKey, onToken }, ref) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);
  const onTokenRef = useRef(onToken);

  useEffect(() => {
    onTokenRef.current = onToken;
  }, [onToken]);

  useImperativeHandle(
    ref,
    () => ({
      reset: () => {
        if (widgetIdRef.current === null || !window.grecaptcha) return;
        try {
          window.grecaptcha.reset(widgetIdRef.current);
        } catch (e) {
          console.error('reCAPTCHA reset failed', e);
        }
      },
    }),
    []
  );

  useEffect(() => {
    let cancelled = false;
    loadRecaptchaScript().then(() => {
      if (cancelled || !containerRef.current || widgetIdRef.current !== null)
        return;
      try {
        widgetIdRef.current = window.grecaptcha!.render(containerRef.current, {
          sitekey: siteKey,
          callback: (token: string) => onTokenRef.current(token),
        });
      } catch (e) {
        console.error('reCAPTCHA render failed', e);
      }
    });
    return () => {
      cancelled = true;
      // Closes the challenge popup that Google appends to <body> and survives
      // the React unmount; reset() is the official way to dismiss it.
      if (widgetIdRef.current !== null && window.grecaptcha) {
        try {
          window.grecaptcha.reset(widgetIdRef.current);
        } catch {
          // ignore — widget DOM may already be torn down
        }
      }
    };
  }, [siteKey]);

  return <div ref={containerRef} className="flex justify-center" />;
});

const RecaptchaWidget = forwardRef<RecaptchaWidgetHandle, RecaptchaWidgetProps>(
  function RecaptchaWidget({ onToken }, ref) {
    const { sscRecaptchaSiteKey } = useEnv();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

    if (!sscRecaptchaSiteKey) return null;

    // Avoid SSR rendering of the Google widget to prevent hydration drift.
    if (!mounted) return null;

    return (
      <GoogleRecaptcha
        ref={ref}
        siteKey={sscRecaptchaSiteKey}
        onToken={onToken}
      />
    );
  }
);

export default RecaptchaWidget;
