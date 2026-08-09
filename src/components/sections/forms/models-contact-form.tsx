'use client';

import ToyotaIcon from '@/components/icons/toyota-icon';
import ModelsContactEmbed from './components/models-contact-embed';
import CustomImage from '@/components/general/custom-image';
import { useCarModels } from '@/contexts/cms-data-context';
import { useSearchParams } from 'next/navigation';
import { MODEL_QUERY_PARAM_KEY, paths } from '@/store/static-variables';
import { usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';

export type ModelsContactFormProps = SectionBaseProps & {
  formTitle: string;
  formSubtitle: string;
  formButtonText: string;
  removeBottomSpace?: boolean;
};

export default function ModelsContactForm({
  id,
  formTitle,
  formSubtitle,
  formButtonText,
  removeBottomSpace,
}: ModelsContactFormProps) {
  const { models } = useCarModels();

  const searchParams = useSearchParams();
  const path = usePathname();
  const selectedModelId = searchParams.get(MODEL_QUERY_PARAM_KEY) || '';

  let isStaticImage = true;
  let imageSrc: string = '/general-use/contact-us-bg.avif';

  try {
    if (path === paths.hev) {
      isStaticImage = false;
      imageSrc = '/site-assets/main/hev/c-bg.avif';
    } else if (path === paths.models) {
      const selectedModel =
        models.find(model => model?.id === selectedModelId) || models[0];
      if (selectedModel?.additionalImages?.[3]?.Url) {
        isStaticImage = false;
        imageSrc = selectedModel?.additionalImages?.[3]?.Url;
      }
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    isStaticImage = true;
    imageSrc = '/general-use/contact-us-bg.avif';
  }

  return (
    <section
      id={id}
      className={cn('pb-12 lg:pb-0', {
        'remove-bottom-section-space': removeBottomSpace,
      })}
    >
      <div className="relative w-full bg-black lg:aspect-1920/667 lg:pt-19.75 lg:pb-23">
        <CustomImage
          src={imageSrc}
          StaticIImage={isStaticImage}
          className="absolute top-0 left-0 hidden size-full lg:block"
        />
        <div className="relative z-10 flex w-full flex-col items-center bg-white px-6 pt-8 pb-14 shadow-[0_0_30px_0_rgba(13,16,45,0.07),0_23px_46px_-11px_rgba(13,16,45,0.10)] md:px-8 lg:mr-6 lg:ml-auto lg:max-w-166.5 lg:p-12 2xl:mr-0 2xl:ml-[55%]">
          <ToyotaIcon className="size-11.25 lg:hidden" />
          <h2
            className="mt-0 text-[30px] text-[#1C244B] uppercase"
            dangerouslySetInnerHTML={{ __html: formTitle }}
          />
          <div
            className="mb-4 text-[16px] font-light text-[#172640]"
            dangerouslySetInnerHTML={{ __html: formSubtitle }}
          />
          <div className="w-full">
            <ModelsContactEmbed formButtonText={formButtonText} />
          </div>
        </div>
      </div>
    </section>
  );
}
