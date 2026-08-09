import CustomImage from '@/components/general/custom-image';
import { getTranslations } from 'next-intl/server';
import DetailedInquiryEmbed from './detailed-inquiry-embed';
import DetailedInquiryContacts from './detailed-inquiry-contacts';
import CtaButton from '@/components/sections/components/cta-button';
import { cn } from '@/lib/utils';
import { DetailedInquiryFormProps } from '../detailed-inquiry-form';

export default async function DetailedInquiryMobile({
  title,
  description,
  formTitle,
  formSubtitle,
  formDescription,
  formButtonText,
  ctas,
  contacts,
  note,
  introVariant,
}: DetailedInquiryFormProps) {
  const t = await getTranslations('Forms');
  const compact = introVariant === 'compact';

  return (
    <div className="bg-linear-to-br from-[#B90000] to-[#5B0000] lg:hidden">
      <div className="relative flex w-full flex-col items-center gap-4 py-6 pb-10 text-white">
        <CustomImage
          StaticIImage
          src="/general-use/quotation.avif"
          className="absolute top-20 left-5 h-auto w-22.5 opacity-18"
        />

        <h2
          className={cn('toyota-book w-[90%] uppercase', {
            'text-center text-[26px]': !compact,
            'text-start text-[25px]': compact,
          })}
          dangerouslySetInnerHTML={{ __html: title }}
        />

        <div
          className="paragraph w-[90%] ps-12 *:text-[14px]!"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        {!!contacts?.length && (
          <DetailedInquiryContacts
            contacts={contacts}
            iconClassName="size-4"
            className="w-[90%] gap-y-1 ps-12 text-[14px]"
          />
        )}

        {note && (
          <div
            className="paragraph w-[90%] ps-12 *:text-[14px]!"
            dangerouslySetInnerHTML={{ __html: note }}
          />
        )}
      </div>

      <div className="bg-white pb-5 shadow-[0px_11.1px_22.21px_rgba(13,16,45,0.10)]">
        <div className="standard-padding pt-6 text-center">
          <h2
            className="mt-0 text-[30px] text-[#1C244B] uppercase"
            dangerouslySetInnerHTML={{ __html: formTitle }}
          />
          <div
            className="mb-4 text-[16px] font-light text-[#172640]"
            dangerouslySetInnerHTML={{ __html: formSubtitle }}
          />
        </div>
        <div className="my-6 px-6">
          <DetailedInquiryEmbed
            formDescription={formDescription}
            formButtonText={formButtonText}
          />
        </div>
      </div>

      {ctas.length > 0 && (
        <div className="py-8">
          <div className="flex items-center gap-5">
            <div className="h-px flex-1 bg-white" />
            <div className="pb-0.5 text-[18px] font-light text-white">
              {t('How can we help you')}
            </div>
            <div className="h-px flex-1 bg-white" />
          </div>
          <div className="mx-auto mt-4 flex w-fit flex-wrap items-center justify-center gap-5 px-6 *:font-light!">
            {ctas.map((cta, index) => (
              <CtaButton
                className="border! border-white! [&:not(:hover):not(:active)]:shadow-none! [&:not(:hover):not(:active)_.btn-bg]:hidden!"
                key={index}
                cta={cta}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
