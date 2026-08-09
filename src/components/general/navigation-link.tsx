'use client';

import { cn } from '@/lib/utils';
import { Link } from '@/i18n/navigation';
import {
  FunctionComponent,
  HTMLAttributeAnchorTarget,
  MouseEventHandler,
  ReactNode,
} from 'react';
import { UrlObject } from 'url';

interface NavigationLinkProps {
  text?: string;
  isActive?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children?: ReactNode;
  href: string | UrlObject;
  target?: HTMLAttributeAnchorTarget;
}

const NavigationLink: FunctionComponent<NavigationLinkProps> = ({
  href,
  target,
  isActive,
  className,
  children,
  onClick,
  text = '',
}) => {
  return (
    <Link
      href={href}
      target={target}
      onClick={onClick}
      data-active={isActive}
      className={cn(
        'group/indicator relative px-2 py-1.5 whitespace-nowrap transition-all duration-500',
        "data-[active='true']:[&_.indicator-line]:w-full! data-[active='true']:[&_.indicator-line]:opacity-100!",
        className
      )}
    >
      {children || text}
      <span className="belt navigation-link-belt indicator-line absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 scale-y-300 rounded-full bg-[#ff2c2c] opacity-0 transition-all duration-500! group-hover/indicator:w-full group-hover/indicator:opacity-100 group-active/indicator:w-full group-active/indicator:opacity-100" />
    </Link>
  );
};

export default NavigationLink;
