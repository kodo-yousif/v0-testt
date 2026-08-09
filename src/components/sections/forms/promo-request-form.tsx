/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';
import ToyotaButton from '@/components/general/toyota-button';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { useTenant } from '@/contexts/tenant-context';
import { CheckIcon, XIcon } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

export type PromoFormData = {
  title: string;
  description: string;
  requiredMessage: string;
  acceptPolicyMessage: string;
  buttonText: string;
};

type Props = {
  vehicle: string;
  form: PromoFormData;
  /** Yandex.Metrika counter id for the tenant, used to report the form goal. */
  metrikaId: number;
};

export default function PromoRequestForm({ form, vehicle, metrikaId }: Props) {
  // Structure comes from the tenant, not a constant: each market's copy carries
  // its own regionId, which routes the ticket and filters the dealer dropdown.
  const { forms } = useTenant();
  const [checked, setChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormLoaded, setIsFormLoaded] = useState(false);
  const [acceptance, setIsAcceptance] = useState<'required' | 'idle'>('idle');
  const [statusMessage, setStatusMessage] = useState<
    { type: 'success'; text: string } | { type: 'error'; text: string } | null
  >(null);
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  const formRef = useRef<(HTMLElement & { submit: () => void }) | null>(null);
  const checkBoxRef = useRef<HTMLElement | null>(null);

  const formReadyCallback = useCallback(() => {
    setIsFormLoaded(true);
  }, []);

  const formSubmit = useCallback(() => {
    if (checked) {
      formRef.current?.submit();
    } else {
      checkBoxRef.current?.focus();

      setIsAcceptance('required');
    }
  }, [checked]);

  const onLoadingChanges = useCallback((newLoading: boolean) => {
    setIsLoading(newLoading);
    if (newLoading) {
      setStatusMessage(null);
      setIsStatusOpen(false);
    }
  }, []);

  const onSuccess = useCallback(
    (_: unknown, message?: string) => {
      try {
        if (window?.ym) {
          console.log('YM form goal reached');
          window?.ym(metrikaId, 'reachGoal', 'form');
        }
      } catch (error) {
        console.error(error);
      }

      setStatusMessage({
        type: 'success',
        text: message || 'Your request has been submitted successfully.',
      });
      setIsStatusOpen(true);
      setIsAcceptance('idle');
      setChecked(false);
    },
    [metrikaId]
  );

  const onError = useCallback((_: unknown, message: string) => {
    setStatusMessage({
      type: 'error',
      text: message || 'Something went wrong. Please try again.',
    });
    setIsStatusOpen(true);
  }, []);

  useEffect(() => {
    if (formRef?.current) {
      // @ts-ignore
      formRef.current.loadingChanges = onLoadingChanges;
      // @ts-ignore
      formRef.current.formReadyCallback = formReadyCallback;
      // @ts-ignore
      formRef.current.successCallback = onSuccess;
      // @ts-ignore
      formRef.current.errorCallback = onError;
    }
  }, [formReadyCallback, onError, onLoadingChanges, onSuccess]);

  const buttonDisabled = !isFormLoaded || isLoading;
  return (
    <div className="mx-auto mt-6 max-w-142.5 border border-[#a2a2a2] bg-black/55 px-8 py-4 backdrop-blur-[2px] lg:mx-0 lg:mt-8 lg:px-12 lg:py-7">
      <h2
        className="toyota-book -mt-2 text-center text-[25px] lg:-mt-1"
        dangerouslySetInnerHTML={{ __html: form?.title || '' }}
      />

      <div
        className="mt-2 mb-5 text-center text-[14px] leading-tight font-light lg:mt-3"
        dangerouslySetInnerHTML={{ __html: form?.description || '' }}
      />

      <div className="min-h-53.25">
        {/* @ts-expect-error - Custom web component */}
        <general-inquiry-form
          ref={formRef}
          language="ru"
          suppressHydrationWarning
          disable-scroll-to-top="true"
          className="promo-form w-full"
          extraPayload={{
            vehicle,
            additionalData: { userAgreement: checked },
          }}
          structure-url={forms.promo}
        />
      </div>

      <div
        className="mt-6 text-[13px] font-light"
        dangerouslySetInnerHTML={{ __html: form?.requiredMessage || '' }}
      />

      <label className="mt-1 flex cursor-pointer gap-2">
        <Checkbox
          // @ts-ignore
          ref={checkBoxRef}
          checked={checked}
          disabled={isLoading}
          onCheckedChange={e => {
            // @ts-ignore
            setChecked(e);
            setIsAcceptance('idle');
          }}
          className={cn('mt-1 transition-all duration-100', {
            'border-red-500! shadow-white/20': acceptance === 'required',
          })}
        />
        <div
          className="text-[13px] font-light"
          dangerouslySetInnerHTML={{ __html: form?.acceptPolicyMessage || '' }}
        />
      </label>

      <div className="mt-10 flex justify-center">
        <ToyotaButton
          loading={isLoading}
          onClick={formSubmit}
          text={form?.buttonText}
          disabled={buttonDisabled}
          className="!min-ws-auto max-w-auto! mx-auto w-fit px-10 font-thin"
        />
      </div>

      <AlertDialog onOpenChange={setIsStatusOpen} open={isStatusOpen}>
        <AlertDialogTitle className="hidden" />
        {statusMessage ? (
          <AlertDialogContent
            overlayClassName="backdrop-blur-[2px]"
            onOverlayClick={() => setIsStatusOpen(false)}
            onOpenAutoFocus={e => e.preventDefault()}
            className="max-h-[90dvh] w-full max-w-[min(95dvw,480px)]! overflow-auto rounded-sm border-neutral-400 bg-black/45! p-6! font-light text-white shadow-lg backdrop-blur-[6px]"
          >
            <button
              type="button"
              className="absolute inset-e-2 top-2 cursor-pointer"
              onClick={() => setIsStatusOpen(false)}
            >
              <XIcon />
            </button>
            <div className="flex items-center gap-3">
              {statusMessage.type === 'success' ? (
                <CheckIcon className="text-green-500" />
              ) : (
                <XIcon className="text-red-500" />
              )}
              <div>
                <div
                  className="text-[14px] leading-tight md:text-[18px]"
                  dangerouslySetInnerHTML={{ __html: statusMessage.text }}
                />
              </div>
            </div>
          </AlertDialogContent>
        ) : null}
      </AlertDialog>
    </div>
  );
}
