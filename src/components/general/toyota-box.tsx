import { cn } from '@/lib/utils';

type ToyotaBoxProps = {
  id?: string;
  className?: string;
  ref?: React.RefObject<HTMLDivElement>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children: any;
};

export default function ToyotaBox({
  id,
  ref,
  children,
  className,
}: ToyotaBoxProps) {
  return (
    <div
      id={id}
      ref={ref}
      className={cn(
        'relative bg-white pt-[3px] shadow-[0.42px_7.5px_11.74px_rgba(38,38,38,0.17)] md:pt-[8.5px] md:shadow-[0.86px_15.56px_24.37px_rgba(38,38,38,0.17)]',
        className
      )}
    >
      <div className="belt absolute top-0 right-0 h-[3px] w-1/2 bg-primary md:h-[8.5px]" />
      {children}
    </div>
  );
}
