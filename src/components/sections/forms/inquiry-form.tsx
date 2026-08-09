'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import ToyotaIcon from '@/components/icons/toyota-icon';
import ToyotaButton from '@/components/general/toyota-button';
import CustomImage from '@/components/general/custom-image';
import { TCA_METRIKA_ID } from '@/app/[locale]/yandex-metrika';
import { useTenant } from '@/contexts/tenant-context';
import { SectionBaseProps } from '@/types/section';
import { cn } from '@/lib/utils';

export type InquiryFormProps = SectionBaseProps & {
  title: string;
  subtitle: string;
  buttonText: string;
  /** Background image shown beside the form on large screens. */
  image: string;
  /** Alt for the background image. Omit only when the image is purely decorative. */
  imageAlt?: string;
  removeBottomSpace?: boolean;
  /**
   * Structure JSON to post through, overriding the tenant's `inlineInquiry`
   * slot — the escape hatch for a single page that needs a different form than
   * the rest of its site. Root-relative, served from `public/`.
   */
  structureUrl?: string;
  /**
   * Fields merged over the submitted values, last word on any key. The form
   * itself asks nothing about the dealer, so a page that belongs to one puts
   * its identity here — otherwise the ticket lands with no company on it.
   * Request-time data, so it comes from the page, not from content JSON.
   */
  extraPayload?: Record<string, unknown>;
};

function FormEmbed({
  buttonText,
  structureUrl,
  extraPayload,
}: Pick<InquiryFormProps, 'buttonText' | 'structureUrl' | 'extraPayload'>) {
  const { forms } = useTenant();
  // Per-market structure: same fields, but the phone field's country list, the
  // region tagged onto the ticket and the endpoint all differ by site.
  const contactUsUrl = structureUrl ?? forms.inlineInquiry;
  const [isLoading, setIsLoading] = useState(false);
  const [isFormLoaded, setIsFormLoaded] = useState(false);
  const formRef = useRef<(HTMLElement & { submit: () => void }) | null>(null);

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

  /**
   * The JSX props only stick when the ADP bundle has already defined the
   * element: React drops object and function props on a custom element that
   * has not upgraded yet, which is the usual case for a form rendered with the
   * page. So they are assigned on the ref too — on mount, and again when the
   * form reports ready.
   */
  const applyProps = useCallback(() => {
    const form = formRef.current as
      (HTMLElement & Record<string, unknown>) | null;
    if (!form) return;

    form.loadingChanges = onLoadingChanges;
    form.successCallback = onSuccess;
    form.extraPayload = extraPayload;
  }, [onLoadingChanges, onSuccess, extraPayload]);

  const formReadyCallback = useCallback(() => {
    applyProps();
    setIsFormLoaded(true);
  }, [applyProps]);

  useEffect(() => {
    applyProps();

    const form = formRef.current as
      (HTMLElement & Record<string, unknown>) | null;
    if (form) form.formReadyCallback = formReadyCallback;
  }, [applyProps, formReadyCallback]);

  const buttonDisabled = !isFormLoaded || isLoading;

  return (
    <div className="flex flex-col items-stretch justify-center gap-9.25">
      <div className="h-91.75 sm:h-58.25">
        {/* @ts-expect-error - Custom web component */}
        <general-inquiry-form
          ref={formRef}
          suppressHydrationWarning
          successCallback={onSuccess}
          extraPayload={extraPayload}
          disable-scroll-to-top="true"
          loadingChanges={onLoadingChanges}
          formReadyCallback={formReadyCallback}
          className="shift-form w-full"
          structure-url={contactUsUrl}
        />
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

export default function InquiryForm({
  id,
  title,
  subtitle,
  buttonText,
  image,
  imageAlt,
  removeBottomSpace,
  structureUrl,
  extraPayload,
}: InquiryFormProps) {
  return (
    <section
      id={id}
      className={cn('pb-12 lg:pb-0', {
        'remove-bottom-section-space': removeBottomSpace,
      })}
    >
      <div className="relative w-full bg-black lg:aspect-1920/667 lg:pt-19.75 lg:pb-23">
        <CustomImage
          src={image}
          alt={imageAlt || ''}
          className="absolute top-0 left-0 hidden size-full lg:block"
        />
        <div className="relative z-10 flex w-full flex-col items-center bg-white px-6 pt-8 pb-14 shadow-[0_0_30px_0_rgba(13,16,45,0.07),0_23px_46px_-11px_rgba(13,16,45,0.10)] md:px-8 lg:mr-6 lg:ml-auto lg:max-w-166.5 lg:p-12 2xl:mr-0 2xl:ml-[55%]">
          <ToyotaIcon className="size-11.25 lg:hidden" />
          <h2
            className="mt-0 text-[30px] text-[#1C244B] uppercase"
            dangerouslySetInnerHTML={{ __html: title || '' }}
          />
          <div
            className="mb-4 text-[16px] font-light text-[#172640]"
            dangerouslySetInnerHTML={{ __html: subtitle || '' }}
          />
          <div className="w-full">
            <FormEmbed
              buttonText={buttonText}
              structureUrl={structureUrl}
              extraPayload={extraPayload}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
