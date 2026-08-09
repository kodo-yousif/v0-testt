/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { ReactNode, useCallback, useRef, useState } from 'react';
import GeneralDialog from '../general/general-dialog';
import ModalFormHeader from '../general/modal-form-header';
import { useTranslations } from 'next-intl';
import ToyotaButton from '../general/toyota-button';
import CustomImage from '../general/custom-image';
import { cn } from '@/lib/utils';
import { TCA_METRIKA_ID } from '@/app/[locale]/yandex-metrika';
import { useTenant } from '@/contexts/tenant-context';
import { useCompanyScopedForm } from '@/hooks/use-company-scoped-form';

type Props = {
  children?: ReactNode;
  ModalTitle?: string;
  ModalButtonText?: string;
  extraPayload?: Record<string, any>;
  /** Structure JSON to open the form with, overriding the tenant's own slot —
   *  see ContactUs. Wins over both the full and the partial variant below. */
  structureUrl?: string;
  /** Identity company id — narrows the dealer dropdown to that company's branches. */
  branchCompanyId?: string;
};

export default function GetAConsultation({
  children,
  ModalTitle,
  extraPayload,
  ModalButtonText,
  structureUrl,
  branchCompanyId,
}: Props) {
  const { forms } = useTenant();
  const [isLoading, setIsLoading] = useState(false);
  const [isFormLoaded, setIsFormLoaded] = useState(false);

  const formRef = useRef<(HTMLElement & { submit: () => void }) | null>(null);
  const t = useTranslations('Forms');

  const formReadyCallback = useCallback(() => {
    setIsFormLoaded(true);
  }, []);

  const formSubmit = useCallback(() => {
    formRef.current?.submit();
  }, []);

  const onLoadingChanges = useCallback((newLoading: boolean) => {
    setIsLoading(newLoading);
  }, []);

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

  const formUrl =
    structureUrl ??
    (extraPayload?.companyBranchId
      ? forms.partialConsultation
      : forms.consultation);

  const { structure, isLoading: isScoping } = useCompanyScopedForm(
    formUrl,
    branchCompanyId
  );

  const buttonDisabled = !isFormLoaded || isLoading || isScoping;
  return (
    <GeneralDialog
      trigger={children}
      closeOnOutsideClick={!isLoading}
      className="w-117.5! touch-pan-y! overflow-y-auto! p-0!"
      contentProps={{
        onWheel: (e: any) => e.stopPropagation(),
        onTouchMove: (e: any) => e.stopPropagation(),
      }}
    >
      <ModalFormHeader className="h-47.5">
        <div className="flex size-full flex-col items-center justify-center">
          <CustomImage
            priority
            StaticIImage
            src="/general-use/modal-phone-icon.avif"
            className="-mb-4 aspect-120/122 h-auto w-30 translate-y-4"
          />
          <h2
            dangerouslySetInnerHTML={{
              __html: ModalTitle || t.raw('Get Consultation'),
            }}
            className="toyota-book w-full text-center text-[26px] text-white"
          />
        </div>
      </ModalFormHeader>

      <div className="px-5 pb-10 md:px-10.5 md:pb-[48.5px]">
        <div
          className={cn('h-63.75', {
            'h-42.5': !!extraPayload?.companyBranchId,
          })}
        >
          {/* The element reads its structure once on mount, so it waits until
              the scoped copy is in hand rather than loading the unscoped URL. */}
          {!isScoping && (
            /* @ts-expect-error - Custom web component */
            <general-inquiry-form
              ref={formRef}
              successCallback={onSuccess}
              disable-scroll-to-top="true"
              loadingChanges={onLoadingChanges}
              formReadyCallback={formReadyCallback}
              className="modal-form shift-form w-full"
              extraPayload={extraPayload}
              structure={structure}
              structure-url={formUrl}
            />
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <ToyotaButton
            loading={isLoading}
            onClick={formSubmit}
            disabled={buttonDisabled}
            text={ModalButtonText || t('Submit')}
            className="!min-ws-auto max-w-auto! mx-auto w-fit px-10 font-thin"
          />
        </div>
      </div>
    </GeneralDialog>
  );
}
