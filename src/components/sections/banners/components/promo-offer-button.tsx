'use client';

import ToyotaButton from '@/components/general/toyota-button';
import PromoInfoDialog, { PromoDialogData } from './promo-info-dialog';

// The trigger child must be created in a client component — Radix `asChild`
// can't adopt a server-rendered element (it silently drops out of SSR).
export default function PromoOfferButton({
  text,
  dialog,
}: {
  text: string;
  dialog: PromoDialogData;
}) {
  return (
    <PromoInfoDialog data={dialog}>
      <ToyotaButton text={text} className="mx-auto mt-4 font-light shadow-sm" />
    </PromoInfoDialog>
  );
}
