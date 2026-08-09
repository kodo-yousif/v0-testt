import CustomImage from '@/components/general/custom-image';
import ToyotaButton from '@/components/general/toyota-button';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import ApplicationFormEmbed from './application-form-embed';
import { ApplicationFormProps } from '../application-form';

export default async function ApplicationFormDesktop({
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
    <div className="hidden items-stretch lg:flex">
      <div className="relative flex flex-1/2 items-center justify-center bg-linear-to-br from-[#B90000] to-[#5B0000] py-20 ps-0">
        <div className="flex flex-col items-center ps-[5vw] xl:ps-[10vw]">
          <h2
            className="toyota-book w-[98%] -translate-x-6 text-center text-white uppercase *:text-[30px] *:2xl:text-[40px]"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          <div className="mt-10 flex items-start">
            <CustomImage
              StaticIImage
              src="/general-use/quotation.avif"
              className="h-auto w-[10vw] translate-y-4"
            />
            <div
              className="paragraph w-[98%] max-w-[450px] pr-10 pl-5 text-white *:text-[20px]! 2xl:pr-2 *:2xl:text-[24px]!"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>
        </div>
      </div>
      <div className="min-w-167.5 flex-1/2 py-6 ps-20 pe-4">
        <div className="w-full max-w-170">
          <div className="w-full border border-[#F1F1F1] px-6 py-10 shadow-[0px_11.1px_22.21px_rgba(13,16,45,0.10),0px_23.13px_46.27px_rgba(13,16,45,0.10)]">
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
              <ApplicationFormEmbed formButtonText={formButtonText} />
            </div>
          </div>
          <div className="pt-8">
            <div className="mx-auto flex max-w-[80%] items-center gap-5">
              <div className="h-px flex-1 bg-[#C0C0C0]" />
              <div className="text-[18px]! font-light text-[#6C6C6C]">
                {t('Official pages')}
              </div>
              <div className="h-px flex-1 bg-[#C0C0C0]" />
            </div>
            <div className="mx-auto mt-4 flex w-fit flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link
                href={linkedIn.url}
                title="LinkedIn page"
                aria-label="LinkedIn page"
              >
                <ToyotaButton
                  type="button"
                  ariaLabel="LinkedIn page"
                  className="text-[15px] [&_.btn-bg]:bg-[linear-gradient(to_right,#009BC5,#004DC0)]!"
                >
                  <span className="flex items-center gap-2">
                    <span dangerouslySetInnerHTML={{ __html: linkedIn.text }} />
                    <CustomImage
                      StaticIImage
                      className="size-[23px]"
                      src="/general-use/linkedin.avif"
                    />
                  </span>
                </ToyotaButton>
              </Link>
              <Link
                href={hh.url}
                title="HeadHunter page"
                aria-label="HeadHunter page"
              >
                <ToyotaButton
                  type="button"
                  className="text-[15px]"
                  ariaLabel="HeadHunter page"
                >
                  <span className="flex items-center gap-2">
                    <span dangerouslySetInnerHTML={{ __html: hh.text }} />
                    <CustomImage
                      StaticIImage
                      className="size-[23px]"
                      src="/general-use/hh.avif"
                    />
                  </span>
                </ToyotaButton>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
