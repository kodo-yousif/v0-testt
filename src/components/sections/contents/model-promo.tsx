import CustomImage from '@/components/general/custom-image';
import { CheckIcon } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { SectionBaseProps } from '@/types/section';
import PromoRequestForm, { PromoFormData } from '../forms/promo-request-form';

export type PromoStat = { color: string; title: string; subTitle: string };
export type PromoFooter = {
  links: { title: string; href: string }[];
  contactInfo: string;
};

export type ModelPromoProps = SectionBaseProps & {
  vehicle: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  items: PromoStat[];
  align: 'left' | 'right';
  pill?: boolean;
  form: PromoFormData;
  metrikaId: number;
  footer?: PromoFooter;
};

const PILL_GRADIENT =
  'bg-[linear-gradient(90deg,#0F1529_0%,#0D1E49_17%,#365EB1_35%,#D9ECF9_46%,#E3F1FB_46%,#D3E9F9_56%,#6DA4D9_72%,#5E8BCC_100%)]';

export default function ModelPromo({
  id,
  vehicle,
  title,
  description,
  image,
  mobileImage,
  items,
  align,
  pill,
  form,
  metrikaId,
  footer,
}: ModelPromoProps) {
  const right = align === 'right';

  return (
    <section id={id} className="relative">
      <div>
        <CustomImage
          StaticIImage
          src={image}
          mobileSrc={mobileImage}
          className="absolute top-0 left-0 size-full min-w-full *:object-center"
        />
      </div>
      <div className="container px-6 2xl:px-0">
        <div
          className={cn(
            'relative z-1 mx-auto max-w-200 lg:mx-0 lg:flex lg:flex-col',
            footer ? 'pt-14 lg:pt-22' : 'py-14 lg:py-22',
            right ? 'lg:ms-auto lg:items-end' : 'lg:me-auto lg:items-start'
          )}
        >
          <h2 className="section-title toyota-book text-center">
            {pill && (
              <div
                className={cn(
                  'me-4 hidden size-12 rotate-90 rounded-full lg:inline-flex',
                  PILL_GRADIENT
                )}
              />
            )}
            <span dangerouslySetInnerHTML={{ __html: title }} />
            {pill && (
              <div
                className={cn(
                  'ms-2 inline-flex size-7.5 rotate-90 rounded-full lg:hidden',
                  PILL_GRADIENT
                )}
              />
            )}
          </h2>

          <div
            className={cn(
              'section-description mt-4 text-center lg:mt-6 lg:w-[80%]',
              right ? 'lg:text-right' : 'lg:text-left'
            )}
            dangerouslySetInnerHTML={{ __html: description }}
          />

          <div
            className={cn(
              'mt-6 flex w-full flex-wrap items-stretch justify-center gap-4 lg:mt-8',
              right ? 'lg:justify-end' : 'lg:justify-start'
            )}
          >
            {items.map((item, index) => (
              <div
                key={index}
                className="promo-glass relative flex max-w-50 grow items-center gap-2 border px-2 py-1 text-center sm:max-w-60 lg:gap-4 lg:px-4 lg:py-2"
              >
                <CheckIcon
                  style={{ color: item.color }}
                  className="size-7 shrink-0"
                />
                <div className="flex h-full flex-col items-start justify-between gap-0.5">
                  <div
                    className="text-start text-[10px] font-light text-white/85 lg:text-[13px]"
                    dangerouslySetInnerHTML={{ __html: item.subTitle || '' }}
                  />
                  <div
                    className="text-[14px] font-semibold lg:text-[18px]"
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                </div>
              </div>
            ))}
          </div>

          <PromoRequestForm
            vehicle={vehicle}
            form={form}
            metrikaId={metrikaId}
          />
        </div>

        {footer && (
          <div className="pb-10 lg:pb-14">
            <div className="relative z-10 flex w-full flex-wrap justify-center gap-4 py-10 text-[12px] underline lg:gap-8 lg:pt-16 lg:text-[17px]">
              {footer.links.map((link, index) => (
                <Link key={index} href={link.href || '#'}>
                  <span dangerouslySetInnerHTML={{ __html: link.title }} />
                </Link>
              ))}
            </div>

            {footer.contactInfo && (
              <div
                className="border border-[#a2a2a2] bg-black/55 p-4 text-justify text-[12px] font-light backdrop-blur-[2px] lg:px-8 lg:text-[14px]"
                dangerouslySetInnerHTML={{ __html: footer.contactInfo }}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
