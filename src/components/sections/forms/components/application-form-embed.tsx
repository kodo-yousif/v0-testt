/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import ToyotaButton from '@/components/general/toyota-button';
import { useCallback, useEffect, useRef, useState } from 'react';
import { TCA_METRIKA_ID } from '@/app/[locale]/yandex-metrika';

const VACANCIES_STRUCTURE_URL = '/forms/vacancies.json';

export default function ApplicationFormEmbed({
  formButtonText,
}: {
  formButtonText: string;
}) {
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

  useEffect(() => {
    if (formRef?.current) {
      // @ts-ignore
      formRef.current.loadingChanges = onLoadingChanges;
      // @ts-ignore
      formRef.current.formReadyCallback = formReadyCallback;
    }
  }, [formReadyCallback, onLoadingChanges]);

  const buttonDisabled = !isFormLoaded || isLoading;

  return (
    <div className="flex flex-col items-stretch justify-center gap-9.25">
      <div className="min-h-125.5 sm:min-h-92">
        {/* @ts-expect-error - Custom web component */}
        <general-form
          ref={formRef}
          suppressHydrationWarning
          successCallback={onSuccess}
          disable-scroll-to-top="true"
          loadingChanges={onLoadingChanges}
          formReadyCallback={formReadyCallback}
          className="shift-form w-full"
          structure-url={VACANCIES_STRUCTURE_URL}
        />
      </div>

      <ToyotaButton
        loading={isLoading}
        onClick={formSubmit}
        disabled={buttonDisabled}
        text={formButtonText}
        className="mx-auto font-light"
      />
    </div>
  );
}
