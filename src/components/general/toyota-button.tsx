import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import CircleHoverBackground from './circle-hover-background';
import { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';
import { Spinner } from '../ui/spinner';

export type ToyotaButtonProps = {
  squeeze?: boolean;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
  noHoverStyle?: boolean;
  disableAnimation?: boolean;
  type?: 'button' | 'submit';
  text?: string | ReactElement;
  variant?: 'outline' | 'primary';
  applyPrimaryEffectsOnActives?: boolean;
  ariaLabel?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function ToyotaButton({
  text,
  type,
  loading,
  squeeze,
  disabled,
  className,
  children,
  variant = 'primary',
  applyPrimaryEffectsOnActives = false,
  noHoverStyle = false,
  disableAnimation = false,
  ariaLabel,
  onClick,
  ...props
}: ToyotaButtonProps) {
  const markup = typeof text === 'string' ? text : undefined;
  const inlineContent = children ?? (markup === undefined ? text : undefined);

  return (
    <Button
      size="lg"
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled || loading}
      {...props}
      className={cn(
        'group/circle relative z-10 min-h-11.25 min-w-55 rounded-none border border-transparent bg-transparent! text-[16px] font-normal disabled:pointer-events-none! disabled:opacity-80!',
        {
          'lg:min-h-12.5 lg:min-w-61.5 lg:text-[18px]': squeeze,
          'md:min-h-12.5 md:min-w-61.5 md:text-[18px]': !squeeze,
          'text-white shadow-[1px_3px_12.6px_rgba(0,0,0,0.61)]':
            variant === 'primary',
          'border border-black text-black md:border-primary':
            variant === 'outline',
          '[&:hover,&:active]:border-transparent! [&:hover,&:active]:text-white [&:hover,&:active]:shadow-[1px_3px_12.6px_rgba(0,0,0,0.61)] [&:hover,&:active]:[&_.btn-bg]:opacity-100!':
            variant === 'outline' && !noHoverStyle,
          '[&:hover,&:active]:border-transparent [&:hover,&:active]:shadow-[1px_3px_12.6px_rgba(0,0,0,0.61)] [&:hover,&:active]:[&_.btn-bg]:opacity-100!':
            applyPrimaryEffectsOnActives,
        },
        className
      )}
    >
      <div
        className={cn(
          'btn-bg pointer-events-none absolute -right-px -left-px -z-10 size-[calc(100%+2px)] overflow-hidden bg-[linear-gradient(90deg,#C00000,#990000)] opacity-0 transition-opacity duration-300',
          {
            'opacity-100!': variant === 'primary',
          }
        )}
      />
      {!disableAnimation && !noHoverStyle && (
        <CircleHoverBackground className="bg-white" />
      )}
      <div className="pointer-events-none absolute size-full overflow-hidden">
        <div
          className={cn(
            'flex size-full -translate-y-full items-center justify-center opacity-0 transition-all duration-1000',
            { 'translate-y-0! opacity-100!': loading }
          )}
        >
          <Spinner className="size-6 text-inherit" />
        </div>
      </div>
      {/* `text` doubles as a markup string and as a node; only the string form
          can go through dangerouslySetInnerHTML. */}
      <span
        className={cn('transition-opacity duration-1000', {
          'opacity-0': loading,
        })}
        {...(inlineContent === undefined && markup !== undefined
          ? { dangerouslySetInnerHTML: { __html: markup } }
          : {})}
      >
        {inlineContent}
      </span>
    </Button>
  );
}
