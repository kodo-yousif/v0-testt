import LineContent from '@/components/general/LineContent';
import { cn } from '@/lib/utils';
import { Poiret_One } from 'next/font/google';
import ActionButton from '@/components/sections/components/action-button';

const poiret = Poiret_One({
  subsets: ['latin'],
  weight: '400',
});

type Props = {
  className?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  cta?: { text: string; url: string };
};

export default function StandardMobileStyle({
  className,
  title,
  subtitle,
  description,
  cta,
}: Props) {
  return (
    <div
      className={cn('pt-[40%] sm:hidden [&_.extra-title]:hidden!', className)}
    >
      {subtitle && description && (
        <div
          className={cn(
            'paragraph absolute -translate-y-full ps-6 text-[36px]! text-white *:text-[36px]!',
            poiret.className
          )}
          dangerouslySetInnerHTML={{ __html: subtitle }}
        />
      )}
      {title && (
        <LineContent className={cn('mt-3 w-full ps-6 [&_.before]:hidden')}>
          <h2
            className="mobile-title max-w-[90%] -translate-y-5 text-[36px] leading-9 font-semibold text-white uppercase"
            dangerouslySetInnerHTML={{ __html: title }}
          />
        </LineContent>
      )}

      {(description || subtitle) && (
        <div
          className="mx-auto mt-1 w-full px-6 text-[14px]! font-light! text-white"
          dangerouslySetInnerHTML={{
            __html:
              subtitle && description
                ? description
                : subtitle || description || '',
          }}
        />
      )}

      {cta && (
        <div
          role="region"
          aria-label="banner actions"
          className="sm:[&_button]: pointer-events-auto mt-[7%] flex justify-center font-normal sm:mt-[7%] sm:justify-start lg:mt-[7%] [&_button]:text-[16px]! [&_button]:font-light!"
        >
          <ActionButton action="url" url={cta.url} text={cta.text} />
        </div>
      )}
    </div>
  );
}
