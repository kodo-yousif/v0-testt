/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import ToyotaButton from '@/components/general/toyota-button';
import { cn } from '@/lib/utils';

export type TestDriveFormType = 'testDrive' | 'inquiry';

export default function TestDriveFormEmbed({
  buttonText,
  structureUrl,
  formType = 'testDrive',
  extraPayload,
}: {
  buttonText: string;
  structureUrl: string;
  formType?: TestDriveFormType;
  extraPayload?: Record<string, unknown>;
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

  useEffect(() => {
    if (formRef?.current) {
      // @ts-ignore
      formRef.current.loadingChanges = onLoadingChanges;
      // @ts-ignore
      formRef.current.formReadyCallback = formReadyCallback;
    }
  }, [formReadyCallback, onLoadingChanges]);

  const buttonDisabled = !isFormLoaded || isLoading;

  const formProps = {
    ref: formRef,
    suppressHydrationWarning: true,
    'disable-scroll-to-top': 'true',
    loadingChanges: onLoadingChanges,
    formReadyCallback,
    extraPayload,
    className: 'shift-form w-full',
    'structure-url': structureUrl,
  };

  return (
    <div className="flex flex-col items-stretch justify-center gap-8">
      <div
        className={cn(
          'flex flex-col justify-center',
          !isFormLoaded && 'min-h-110 sm:min-h-76'
        )}
      >
        {formType === 'inquiry' ? (
          // @ts-expect-error - Custom web component
          <general-inquiry-form {...formProps} />
        ) : (
          // @ts-expect-error - Custom web component
          <test-drive-form {...formProps} />
        )}
      </div>

      <ToyotaButton
        loading={isLoading}
        onClick={formSubmit}
        disabled={buttonDisabled}
        className="mx-auto font-light"
        text={buttonText}
      />
    </div>
  );
}
