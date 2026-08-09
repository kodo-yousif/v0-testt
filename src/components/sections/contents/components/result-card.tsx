import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import { FunctionComponent } from 'react';
import { ResultCard } from '../result-cards';

type Props = {
  className?: string;
} & ResultCard;

const Card: FunctionComponent<Props> = ({
  className,
  title,
  subtitle,
  footer,
  icon,
}) => {
  return (
    <div
      className={cn(
        'relative aspect-square! w-[155px]! border-r-[3.5px] border-primary p-4 pe-0 shadow-[0.48px_8.65px_13.56px_rgba(56,56,56,0.17)] sm:w-50! md:w-[230px]! md:border-r-[6.5px] md:shadow-[0.86px_15.56px_24.37px_rgba(56,56,56,0.17)] lg:w-50! lg:p-2 xl:w-[250px]! xl:p-4 2xl:w-70!',
        className
      )}
    >
      <CustomImage
        src={icon}
        className="absolute top-2 right-2 -z-10 aspect-square size-[50px] opacity-11 md:size-[60px] lg:opacity-100 2xl:size-[70px]"
      />
      <div className="flex h-full flex-col justify-between">
        <h6
          className="mt-9 max-w-[calc(100%-50px)] text-[16px] font-light md:mt-16 md:text-[24px] lg:max-w-[calc(100%-20px)] xl:max-w-[calc(100%-50px)] 2xl:text-[30px]"
          dangerouslySetInnerHTML={{ __html: title }}
        />

        <div className="mt-4 flex w-full max-w-[calc(100%-12px)] items-center justify-between gap-2 px-1">
          <span className="flex items-center text-[22px] font-light text-primary md:text-[27px] 2xl:text-[35px]">
            <span dangerouslySetInnerHTML={{ __html: subtitle }} />+
          </span>
          <div
            className="text-[12px] font-light md:text-[18px] 2xl:text-[21px]"
            dangerouslySetInnerHTML={{ __html: footer }}
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
