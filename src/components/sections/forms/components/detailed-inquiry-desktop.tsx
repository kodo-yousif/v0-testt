import CustomImage from '@/components/general/custom-image';
import { getTranslations } from 'next-intl/server';
import DetailedInquiryEmbed from './detailed-inquiry-embed';
import DetailedInquiryContacts from './detailed-inquiry-contacts';
import ToyotaIcon from '@/components/icons/toyota-icon';
import CtaButton from '@/components/sections/components/cta-button';
import { cn } from '@/lib/utils';
import { DetailedInquiryFormProps } from '../detailed-inquiry-form';

export default async function DetailedInquiryDesktop({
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
    <div className="relative hidden bg-linear-to-br from-[#B90000] to-[#5B0000] py-20 lg:block">
      <div className="standard-padding absolute left-1/2 container -mt-6 -translate-x-1/2">
        <ToyotaIcon className="h-12.5 text-white" />
      </div>
      <div className="standard-padding container flex items-stretch gap-8 2xl:gap-10">
        <div className="relative flex flex-[55%] items-center py-20 ps-0">
          <div className="flex w-full flex-col items-center">
            <h2
              className={cn('toyota-book w-full text-white uppercase', {
                '*:text-[30px] *:2xl:text-[40px]': !compact,
                '*:text-[40px]': compact,
              })}
              dangerouslySetInnerHTML={{ __html: title }}
            />

            <div className="mt-10 flex w-full items-start">
              <CustomImage
                StaticIImage
                src="/general-use/quotation.avif"
                className="h-auto w-[14vw] shrink-0 translate-y-4 xl:-ml-5 2xl:-ml-10"
              />
              <div className="flex-1 pr-10 pl-5 text-white 2xl:pr-2">
                <div
                  dangerouslySetInnerHTML={{ __html: description }}
                  className={cn('paragraph', {
                    '*:text-[18px]! *:2xl:text-[20px]!': !compact,
                    '*:text-[22px]!': compact,
                  })}
                />

                {!!contacts?.length && (
                  <DetailedInquiryContacts
                    contacts={contacts}
                    iconClassName={cn('size-5', {
                      '2xl:size-[22px]': !compact,
                      'size-[22px]': compact,
                    })}
                    className={cn('my-6 gap-y-1.5 ps-6', {
                      'text-[18px] 2xl:text-[20px]': !compact,
                      'text-[22px]': compact,
                    })}
                  />
                )}

                {note && (
                  <div
                    dangerouslySetInnerHTML={{ __html: note }}
                    className={cn('paragraph', {
                      '*:text-[18px]! *:2xl:text-[20px]!': !compact,
                      '*:text-[22px]!': compact,
                    })}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="flex min-w-140 flex-[45%] items-center justify-center">
          <div className="w-full max-w-170">
            <div className="w-full border-2 border-[#F1F1F1] bg-white px-6 py-10 shadow-[0px_11.1px_22.21px_rgba(13,16,45,0.10),0px_23.13px_46.27px_rgba(13,16,45,0.10)]">
              <div className="text-center">
                <h2
                  className="mt-0 text-[30px] text-[#1C244B] uppercase"
                  dangerouslySetInnerHTML={{ __html: formTitle }}
                />
                <div
                  className="mb-4 text-[16px] font-light text-[#172640]"
                  dangerouslySetInnerHTML={{ __html: formSubtitle }}
                />
              </div>
              <div className="mt-7 px-2">
                <DetailedInquiryEmbed
                  formDescription={formDescription}
                  formButtonText={formButtonText}
                />
              </div>
            </div>
            {ctas.length > 0 && (
              <div className="pt-8">
                <div className="mx-auto flex max-w-[90%] items-center gap-5">
                  <div className="h-px flex-1 bg-[#C0C0C0]" />
                  <div className="pb-0.5 text-[18px]! font-light text-white">
                    {t('How can we help you')}
                  </div>
                  <div className="h-px flex-1 bg-[#C0C0C0]" />
                </div>
                <div className="mx-auto mt-4 flex w-fit flex-wrap items-center justify-center gap-x-6 gap-y-2 *:font-light!">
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
        </div>
      </div>
    </div>
  );
}
