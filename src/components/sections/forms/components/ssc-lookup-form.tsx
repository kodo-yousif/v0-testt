/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import CustomImage from '@/components/general/custom-image';
import GeneralDialog, {
  GeneralDialogRef,
} from '@/components/general/general-dialog';
import ModalFormHeader from '@/components/general/modal-form-header';
import ToyotaButton from '@/components/general/toyota-button';
import { useEnv } from '@/contexts/env-context';
import { useTenant } from '@/contexts/tenant-context';
import { useTranslations } from 'next-intl';
import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import {
  iconSources,
  ResponseState,
  VehicleResponse,
} from './ssc-lookup-statics';
import { cn } from '@/lib/utils';
import { CircleAlert, CircleCheckBig, Loader2, XIcon } from 'lucide-react';
import { TCA_METRIKA_ID } from '@/app/[locale]/yandex-metrika';
import RecaptchaWidget, { RecaptchaWidgetHandle } from './recaptcha-widget';

type SscLookupFormProps = {
  formDescription: string;
  formButtonText: string;
};

type CampaignBadgeProps = {
  children?: ReactNode;
  variant?: 'red' | 'green' | 'orange';
};

const CampaignBadge = ({ variant = 'green', children }: CampaignBadgeProps) => (
  <div
    className={cn(
      'flex items-center gap-3 rounded-lg border-2 px-2 py-2 text-[14] md:text-[18px]',
      {
        'border-[#fde7e7] bg-[#fde7e7] text-[#be0000]': variant === 'red',
        'border-[#cb7301] bg-[#fee9cd] text-[#7a3500]': variant === 'orange',
        'border-[#658a3a] bg-[#e9f2db] text-[#276e00]': variant === 'green',
      }
    )}
  >
    {variant === 'red' && <XIcon className="translate-y-px" />}
    {variant === 'orange' && <CircleAlert className="translate-y-px" />}
    {variant === 'green' && <CircleCheckBig className="translate-y-px" />}
    {children}
  </div>
);

const SSCLookupStatuses = {
  NoRecall: 0,
  RecallExists: 1,
  NoApplicableVehicleFound: 2,
  TmcErrorResponse: 3,
  RelayServerNoResponse: 4,
  PendingTMCLookup: 100,
} as const;

type SscStatusKey =
  | 'sscStatusNoRecall'
  | 'sscStatusRecallExists'
  | 'sscStatusNoApplicableVehicle'
  | 'sscStatusPending'
  | 'sscStatusTmcError';

function indeterminateStatusKey(status: number | null): SscStatusKey {
  switch (status) {
    case SSCLookupStatuses.NoApplicableVehicleFound:
      return 'sscStatusNoApplicableVehicle';
    case SSCLookupStatuses.PendingTMCLookup:
      return 'sscStatusPending';
    default:
      return 'sscStatusTmcError';
  }
}

type RecaptchaPhase = 'idle' | 'submitting' | 'done' | 'error';

function isRecaptchaTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return !!(
    target.closest('iframe[src*="google.com/recaptcha"]') ||
    target.closest('.grecaptcha-badge') ||
    target.closest('div[style*="z-index: 2000000000"]')
  );
}

export default function SscLookupForm({
  formDescription,
  formButtonText,
}: SscLookupFormProps) {
  const { unauthorizedSscLookupBaseUrl } = useEnv();
  const { forms } = useTenant();
  const [isLoading, setIsLoading] = useState(false);
  const [isFormLoaded, setIsFormLoaded] = useState(false);
  const [responseState, setResponseState] = useState<ResponseState>('safe');
  const [vehicleInfo, setVehicleInfo] = useState<VehicleResponse | null>(null);

  const [recaptchaPhase, setRecaptchaPhase] = useState<RecaptchaPhase>('idle');
  const [unauthorizedSscStatus, setUnauthorizedSscStatus] = useState<
    number | null
  >(null);

  const dialogRef: GeneralDialogRef = useRef(null);
  const formRef = useRef<(HTMLElement & { submit: () => void }) | null>(null);
  const recaptchaRef = useRef<RecaptchaWidgetHandle>(null);

  const t = useTranslations('sarii');

  const formReadyCallback = useCallback(() => {
    setIsFormLoaded(true);
  }, []);

  const formSubmit = useCallback(() => {
    formRef.current?.submit();
  }, []);

  const onLoadingChanges = useCallback((newLoading: boolean) => {
    setIsLoading(newLoading);
  }, []);

  const onSuccess = useCallback((response?: VehicleResponse) => {
    setRecaptchaPhase('idle');
    setUnauthorizedSscStatus(null);

    try {
      if (!response) throw new Error('No SSC response found');

      try {
        if (window?.ym) {
          console.log('YM form goal reached');
          window?.ym(TCA_METRIKA_ID, 'reachGoal', 'form');
        }
      } catch (error) {
        console.error(error);
      }

      setVehicleInfo(response);

      if (response?.isAuthorized === false) setResponseState('unauthorized');
      else if (
        response?.ssc &&
        Array.isArray(response?.ssc) &&
        !!response.ssc?.some(s => !s.repaired)
      )
        setResponseState('campaign');
      else setResponseState('safe');
    } catch (error) {
      console.error(error);

      setResponseState('error');
    } finally {
      setTimeout(() => {
        if (dialogRef.current) dialogRef.current.setIsOpen(true);
      }, 500);
    }
  }, []);

  const failRecaptcha = useCallback(() => {
    recaptchaRef.current?.reset();
    setRecaptchaPhase('error');
  }, []);

  const runUnauthorizedSscLookup = useCallback(
    async (token: string) => {
      if (!vehicleInfo?.vin || !vehicleInfo?.sscLogId) return;
      if (!unauthorizedSscLookupBaseUrl) {
        failRecaptcha();
        return;
      }
      setRecaptchaPhase('submitting');
      try {
        const url = `${unauthorizedSscLookupBaseUrl}/${encodeURIComponent(vehicleInfo.vin)}/${encodeURIComponent(vehicleInfo.sscLogId)}`;
        const res = await fetch(url, {
          method: 'GET',
          headers: { 'Ssc-Recaptcha-Token': token },
        });
        if (!res.ok) {
          failRecaptcha();
          return;
        }
        const body = (await res.json()) as { sscLookupStatus?: number };
        if (typeof body.sscLookupStatus !== 'number') {
          failRecaptcha();
          return;
        }
        setUnauthorizedSscStatus(body.sscLookupStatus);
        setRecaptchaPhase('done');
      } catch {
        failRecaptcha();
      }
    },
    [
      vehicleInfo?.vin,
      vehicleInfo?.sscLogId,
      unauthorizedSscLookupBaseUrl,
      failRecaptcha,
    ]
  );

  useEffect(() => {
    if (formRef?.current) {
      // @ts-ignore
      formRef.current.loadingChanges = onLoadingChanges;
      // @ts-ignore
      formRef.current.formReadyCallback = formReadyCallback;
      // @ts-ignore
      formRef.current.successCallback = onSuccess;
    }
  }, [formReadyCallback, onLoadingChanges, onSuccess]);

  const buttonDisabled = !isFormLoaded || isLoading;

  const isUnauthorized = responseState === 'unauthorized';
  const recaptchaCompleted = recaptchaPhase === 'done';
  const sscShowsClear = unauthorizedSscStatus === SSCLookupStatuses.NoRecall;
  const sscShowsRecall =
    unauthorizedSscStatus === SSCLookupStatuses.RecallExists;
  const sscIndeterminate =
    recaptchaCompleted && !sscShowsClear && !sscShowsRecall;
  const sscFailed = recaptchaPhase === 'error';

  const headerState: ResponseState =
    isUnauthorized && recaptchaCompleted && sscShowsClear
      ? 'safe'
      : isUnauthorized && recaptchaCompleted && sscShowsRecall
        ? 'campaign'
        : responseState;

  const showRecaptchaInHeader =
    isUnauthorized &&
    !recaptchaCompleted &&
    !!vehicleInfo?.vin &&
    !!vehicleInfo?.sscLogId;

  const isTakata: boolean = !!(
    !!vehicleInfo &&
    responseState === 'campaign' &&
    vehicleInfo?.ssc?.some(
      ssc =>
        !ssc.repaired &&
        ssc?.labors?.some(labor =>
          labor.laborCode?.toLocaleUpperCase().startsWith('BGG23C')
        )
    )
  );

  return (
    <>
      <GeneralDialog
        ref={dialogRef}
        closeOnOutsideClick
        className="w-117.5! p-0!"
        contentProps={{
          onInteractOutside: (e: Event) => {
            if (isRecaptchaTarget(e.target)) e.preventDefault();
          },
          onFocusOutside: (e: Event) => {
            if (isRecaptchaTarget(e.target)) e.preventDefault();
          },
        }}
      >
        <ModalFormHeader className="h-fit">
          <div className="top-10 flex w-full flex-col px-1 pt-6 pb-9 text-center text-white md:pt-10 md:pb-12">
            <CustomImage
              priority
              StaticIImage
              src={iconSources[headerState]}
              className="mx-auto -mb-4 aspect-140/143 w-30 md:-mb-6 md:w-35"
            />
            <h2
              className="text-[24px] leading-tight font-semibold md:text-[33px]"
              dangerouslySetInnerHTML={{
                __html: t.raw(`${headerState}ModalTitle`),
              }}
            />
            <p
              className={cn('mt-1 text-[18px] font-light md:text-[20px]', {
                'text-[14px] md:text-[16px]': headerState === 'unauthorized',
              })}
              dangerouslySetInnerHTML={{
                __html: t.raw(`${headerState}ModalDescription`),
              }}
            />
            {showRecaptchaInHeader && (
              <div className="mt-5 flex flex-col items-center gap-3 px-4">
                <p className="text-[13px] font-light text-white/80 md:text-[14px]">
                  {t('unauthorizedRecaptchaPrompt')}
                </p>
                <RecaptchaWidget
                  ref={recaptchaRef}
                  onToken={runUnauthorizedSscLookup}
                />
                {recaptchaPhase === 'submitting' && (
                  <div
                    className="flex items-center gap-2 text-[13px] font-light text-white/80 md:text-[14px]"
                    role="status"
                    aria-live="polite"
                  >
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t('sscChecking')}</span>
                  </div>
                )}
                {recaptchaPhase === 'error' && (
                  <p
                    className="text-[13px] font-light text-white/80 md:text-[14px]"
                    role="status"
                    aria-live="polite"
                  >
                    {t('sscRetryPrompt')}
                  </p>
                )}
              </div>
            )}
          </div>
        </ModalFormHeader>
        {isUnauthorized && vehicleInfo !== null && (
          <div className="flex flex-col gap-2 p-4 pt-0! md:gap-4 md:p-6">
            <CampaignBadge variant="orange">
              {t('carIsUnauthorized')}
            </CampaignBadge>
            <CampaignBadge variant="orange">
              {t('notHaveActiveWarranty')}
            </CampaignBadge>
            {sscIndeterminate && (
              <CampaignBadge variant="orange">
                {t(indeterminateStatusKey(unauthorizedSscStatus))}
              </CampaignBadge>
            )}
            {sscFailed && (
              <CampaignBadge variant="orange">
                {t('sscStatusTmcError')}
              </CampaignBadge>
            )}
          </div>
        )}
        {responseState !== 'error' &&
          !isUnauthorized &&
          vehicleInfo !== null && (
            <div className="flex flex-col gap-2 p-4 pt-0! md:gap-4 md:p-6">
              <CampaignBadge
                variant={vehicleInfo?.isAuthorized ? 'green' : 'orange'}
              >
                {vehicleInfo?.isAuthorized
                  ? t('carIsAuthorized')
                  : t('carIsUnauthorized')}
              </CampaignBadge>

              {isTakata && (
                <CampaignBadge variant="red">
                  {t('takataMessage')}
                </CampaignBadge>
              )}

              <CampaignBadge
                variant={
                  vehicleInfo?.warranty?.hasActiveWarranty ? 'green' : 'orange'
                }
              >
                {vehicleInfo?.warranty?.hasActiveWarranty
                  ? t('haveActiveWarranty')
                  : t('notHaveActiveWarranty')}
              </CampaignBadge>
            </div>
          )}
      </GeneralDialog>
      <div className="my-7 min-h-47.5 w-full">
        {/* @ts-expect-error - Custom web component */}
        <ssc-lookup-form
          ref={formRef}
          suppressHydrationWarning
          disable-scroll-to-top="true"
          className="shift-form w-full"
          structure-url={forms.sscLookup}
        />
      </div>
      <div className="flex flex-col items-center gap-5.5">
        <p
          className="toyota-text mx-auto text-center! text-[#172640]! italic"
          dangerouslySetInnerHTML={{ __html: formDescription }}
        />

        <ToyotaButton
          loading={isLoading}
          className="mx-auto"
          onClick={formSubmit}
          disabled={buttonDisabled}
          text={formButtonText}
        />
      </div>
    </>
  );
}
