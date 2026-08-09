'use client';

import { ReactNode } from 'react';
import ToyotaIcon from '../icons/toyota-icon';
import { useBlackNavigation } from '@/store/use-black-navigation';
import { cn } from '@/lib/utils';
import { Link } from '@/i18n/navigation';
import { paths } from '@/store/static-variables';

type NavigationLogoProps = {
  href?: string;
  label?: string;
  /** Overrides the default Toyota Central Asia icon — e.g. a tenant wordmark. */
  children?: ReactNode;
};

export default function NavigationLogo({
  href = paths.home,
  label = 'Toyota Central Asia home',
  children,
}: NavigationLogoProps) {
  const { isBlackNavigation } = useBlackNavigation();
  return (
    <Link
      href={href}
      title={label}
      aria-label={label}
      className="relative z-20 cursor-pointer"
    >
      <span className="sr-only">{label}</span>
      {children ?? (
        <ToyotaIcon
          className={cn('h-auto w-11 fill-white lg:w-[77px]', {
            'fill-black': isBlackNavigation(),
          })}
        />
      )}
    </Link>
  );
}
