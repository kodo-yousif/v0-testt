import { ReactNode } from 'react';

export default function BannerTextsContainer({
  children,
}: {
  children?: ReactNode;
}) {
  return (
    <div className="pointer-events-none absolute top-0 left-0 z-1 size-full overflow-hidden select-none">
      <div className="relative size-full">{children}</div>
    </div>
  );
}
