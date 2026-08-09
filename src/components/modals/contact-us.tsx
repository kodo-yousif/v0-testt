'use client';

import { ReactNode, useCallback, useRef, useState } from 'react';
import GeneralDialog from '../general/general-dialog';
import ModalFormHeader from '../general/modal-form-header';
import { useTranslations } from 'next-intl';
import ToyotaButton from '../general/toyota-button';
import CustomImage from '../general/custom-image';
import { useTenant } from '@/contexts/tenant-context';
import { TCA_METRIKA_ID } from '@/app/[locale]/yandex-metrika';
import { useCompanyScopedForm } from '@/hooks/use-company-scoped-form';

type Props = {
  children?: ReactNode;
  ModalTitle?: string;
  ModalButtonText?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extraPayload?: Record<string, any>;
  /**
   * Structure JSON to open the form with, overriding the tenant's own slot.
   * The escape hatch for a single page that needs a different structure than
   * the rest of its site — the tenant registry (`DEFAULT_FORMS` in
   * `src/tenants/config.ts`) is still what every other page reads. Served from
   * `public/`, so the path is root-relative and carries no `/public` prefix.
   */
  structureUrl?: string;
  /** Identity company id — narrows the dealer dropdown to that company's branches. */
  branchCompanyId?: string;
};

export default function ContactUs({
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

  const formUrl = structureUrl ?? forms.contactUsModal;

  const { structure, isLoading: isScoping } = useCompanyScopedForm(
    formUrl,
    branchCompanyId
  );

  const buttonDisabled = !isFormLoaded || isLoading || isScoping;
  return (
    <GeneralDialog
      trigger={children}
      className="w-117.5! touch-pan-y! overflow-y-auto! p-0!"
      closeOnOutsideClick={!isLoading}
      contentProps={{
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onWheel: (e: any) => e.stopPropagation(),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onTouchMove: (e: any) => e.stopPropagation(),
      }}
    >
      <ModalFormHeader className="h-47.5">
        <div className="flex size-full flex-col items-center justify-center">
          <CustomImage
            priority
            StaticIImage
            className="-mb-4 aspect-120/122 h-auto w-30 translate-y-4"
            src="/general-use/modal-phone-icon.avif"
          />
          <h2
            dangerouslySetInnerHTML={{
              __html: ModalTitle || t.raw('ContactUsDialogHeader'),
            }}
            className="toyota-book w-full text-center text-[26px] text-white"
          />
        </div>
      </ModalFormHeader>

      <div className="px-5 pb-10 md:px-10.5 md:pb-[48.5px]">
        <div className="min-h-42.5">
          {!isScoping && (
            /* @ts-expect-error - Custom web component */
            <general-inquiry-form
              ref={formRef}
              successCallback={onSuccess}
              extraPayload={extraPayload}
              disable-scroll-to-top="true"
              loadingChanges={onLoadingChanges}
              formReadyCallback={formReadyCallback}
              className="modal-form shift-form w-full"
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
            text={ModalButtonText || t('ContactUsDialogSubmit')}
            className="!min-ws-auto max-w-auto! mx-auto w-fit px-10 font-thin"
          />
        </div>
      </div>
    </GeneralDialog>
  );
}
