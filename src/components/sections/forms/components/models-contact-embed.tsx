/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import ToyotaButton from '@/components/general/toyota-button';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { TCA_METRIKA_ID } from '@/app/[locale]/yandex-metrika';

const CONTACT_US_STRUCTURE_URL = '/forms/contact-us.json';

export default function ModelsContactEmbed({
  formButtonText,
}: {
  formButtonText: string;
}) {
  const t = useTranslations('Forms');
  const [isLoading, setIsLoading] = useState(false);
  const [isFormLoaded, setIsFormLoaded] = useState(false);
  const formRef = useRef<(HTMLElement & { submit: () => void }) | null>(null);

  const formSubmit = useCallback(() => {
    formRef.current?.submit();
  }, []);

  const onLoadingChanges = useCallback((newLoading: boolean) => {
    setIsLoading(newLoading);
  }, []);

  const formReadyCallback = useCallback(() => {
    if (formRef?.current) {
      // @ts-ignore
      formRef.current.loadingChanges = onLoadingChanges;
      // @ts-ignore
      formRef.current.formReadyCallback = formReadyCallback;
    }
    setIsFormLoaded(true);
  }, [onLoadingChanges]);

  useEffect(() => {
    if (formRef?.current) {
      // @ts-ignore
      formRef.current.loadingChanges = onLoadingChanges;
      // @ts-ignore
      formRef.current.formReadyCallback = formReadyCallback;
    }
  }, [formReadyCallback, onLoadingChanges]);

  const buttonDisabled = !isFormLoaded || isLoading;

  const onSuccess = useCallback(async () => {
    try {
      if (window?.ym) {
        console.log('YM form goal reached');
        window?.ym(TCA_METRIKA_ID, 'reachGoal', 'form');
      }
    } catch (error) {
      console.error(error);
    }

    return true;
  }, []);

  return (
    <div className="flex flex-col items-stretch justify-center gap-9.25">
      <div className="h-91.75 sm:h-58.25">
        {/* @ts-expect-error - Custom web component */}
        <general-inquiry-form
          ref={formRef}
          suppressHydrationWarning
          successCallback={onSuccess}
          disable-scroll-to-top="true"
          loadingChanges={onLoadingChanges}
          formReadyCallback={formReadyCallback}
          className="shift-form w-full"
          structure-url={CONTACT_US_STRUCTURE_URL}
        />
      </div>

      <ToyotaButton
        loading={isLoading}
        onClick={formSubmit}
        disabled={buttonDisabled}
        className="mx-auto font-light"
        text={formButtonText || t.raw('Request a Call')}
      />
    </div>
  );
}
