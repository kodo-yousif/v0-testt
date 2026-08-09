'use client';

import ToyotaButton from '@/components/general/toyota-button';
import { cn } from '@/lib/utils';
import PromoInfoDialog from './promo-info-dialog';
import { PromoDialogData } from '@/types/promotion';

// The trigger child must be created in a client component — Radix `asChild`
// can't adopt a server-rendered element (it silently drops out of SSR).
export default function PromoOfferButton({
  text,
  dialog,
  className,
  scrollTo,
}: {
  text: string;
  dialog: PromoDialogData;
  /** Merged onto the button — lets a hero lift it off a busy photo. */
  className?: string;
  /**
   * Section to jump to instead of opening the dialog. Set once a page carries
   * a section that answers the same question live — the finance calculator
   * quotes the very terms the dialog only describes, so the button sends
   * people to it rather than to a static copy of them. Omitted, the dialog
   * opens as before.
   */
  scrollTo?: string;
}) {
  if (scrollTo) {
    // The anchor owns the spacing so the button keeps only its own look —
    // otherwise the margins land on the button inside a full-width flex item.
    return (
      <a href={`#${scrollTo}`} className={cn('mx-auto mt-4', className)}>
        <ToyotaButton text={text} className="font-light shadow-sm" />
      </a>
    );
  }

  return (
    <PromoInfoDialog data={dialog}>
      <ToyotaButton
        text={text}
        className={cn('mx-auto mt-4 font-light shadow-sm', className)}
      />
    </PromoInfoDialog>
  );
}
