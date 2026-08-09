import CustomImage from '@/components/general/custom-image';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import ApplicationFormEmbed from './application-form-embed';
import { ApplicationFormProps } from '../application-form';

export default async function ApplicationFormMobile({
  title,
  description,
  formTitle,
  formSubtitle,
  formButtonText,
  linkedIn,
  hh,
}: ApplicationFormProps) {
  const t = await getTranslations('Forms');

  return (
    <div className="bg-linear-to-br from-[#B90000] to-[#5B0000] lg:hidden">
      <div className="relative flex w-full flex-col items-center gap-4 py-6 pb-10 text-white">
        <CustomImage
          StaticIImage
          src="/general-use/quotation.avif"
          className="absolute top-20 left-5 h-auto w-22.5 opacity-18"
        />

        <h2
          className="toyota-book w-[90%] text-center text-[26px] uppercase"
          dangerouslySetInnerHTML={{ __html: title }}
        />

        <div
          className="paragraph w-[90%] ps-12 *:text-[14px]!"
          dangerouslySetInnerHTML={{ __html: description }}
        />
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
          <ApplicationFormEmbed formButtonText={formButtonText} />
        </div>
      </div>

      <div className="py-8">
        <div className="flex items-center gap-5">
          <div className="h-px flex-1 bg-white" />
          <div className="text-[18px] font-light text-white">
            {t('Official pages')}
          </div>
          <div className="h-px flex-1 bg-white" />
        </div>
        <div className="mx-auto mt-4 flex w-fit items-center gap-10">
          <Link
            href={linkedIn.url}
            title="LinkedIn page"
            aria-label="LinkedIn page"
          >
            <button
              type="button"
              aria-label="LinkedIn page"
              className="flex size-13 items-center justify-center bg-[linear-gradient(to_right,#009BC5,#004DC0)]! shadow-[7.01px_10.52px_21.04px_rgba(0,0,0,0.25)]"
            >
              <CustomImage
                StaticIImage
                className="size-5.75"
                src="/general-use/linkedin.avif"
              />
            </button>
          </Link>
          <Link
            href={hh.url}
            title="HeadHunter page"
            aria-label="HeadHunter page"
          >
            <button
              type="button"
              aria-label="HeadHunter page"
              className="flex size-13 items-center justify-center bg-[linear-gradient(to_right,#C00000,#990000)]! shadow-[7.01px_10.52px_21.04px_rgba(0,0,0,0.25)]"
            >
              <CustomImage
                StaticIImage
                src="/general-use/hh.avif"
                className="size-5.75"
              />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
