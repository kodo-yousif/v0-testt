import { ReactNode } from 'react';
import CustomImage from './custom-image';
import { cn } from '@/lib/utils';
import { StaticSectionProps } from '@/lib/cms/types';

type Props = {
  image?: string;
  className?: string;
  children?: ReactNode;
  mobileImage?: string;
  titleClassName?: string;
  data?: StaticSectionProps;
  descriptionClassName?: string;
} & StaticSectionProps;

export function ContactFooterSection({
  id,
  children,
  className,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn('relative aspect-440/800 md:aspect-1920/960', className)}
    >
      {children}
    </section>
  );
}

export default function ContactFooter(data: Props) {
  return (
    <div className={data.className}>
      <CustomImage
        src={data}
        className="absolute top-0 left-0 -z-20 size-full bg-slate-200"
      />

      <div className="standard-padding container pt-15 pb-[25vw] md:pt-[35px] xl:pt-20">
        <h2
          className={cn(
            data?.titleClassName,
            'title text-center text-[24px] text-[#353535] uppercase lg:text-[50px] [&_b]:font-bold! [&_strong]:font-bold!'
          )}
          dangerouslySetInnerHTML={{
            __html: data?.Title || data?.data?.Title || '',
          }}
        />

        <div
          className={cn(
            data?.descriptionClassName,
            'desc mt-[19px] text-center text-sm font-light text-[#585858] md:mt-[10px] md:text-lg lg:mt-[30px] lg:text-[22px]! [&_b]:font-bold! [&_strong]:font-bold!'
          )}
          dangerouslySetInnerHTML={{
            __html: data?.Description || data?.data?.Description || '',
          }}
        />

        {data?.children}
      </div>
    </div>
  );
}
