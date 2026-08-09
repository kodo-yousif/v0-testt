'use client';

import { ReactNode } from 'react';
import ActionButton from './action-button';

// Loose CTA shape as it arrives from content JSON (action is a plain string).
// Bridges to ActionButton's discriminated union.
export type CtaData = {
  action: string;
  text?: string;
  url?: string;
  modalTitle?: string;
  modalButtonText?: string;
  extraPayload?: Record<string, unknown>;
  /** Structure JSON to open the modal's form with, overriding the tenant's own
   *  slot. Comes from content JSON, so it is a plain root-relative URL. */
  structureUrl?: string;
  /** Identity company id — narrows the modal's dealer dropdown to that company. */
  branchCompanyId?: string;
};

export default function CtaButton({
  cta,
  className,
  children,
}: {
  cta: CtaData;
  className?: string;
  children?: ReactNode;
}) {
  if (cta.action === 'url') {
    return (
      <ActionButton
        action="url"
        url={cta.url ?? '#'}
        text={cta.text}
        className={className}
      >
        {children}
      </ActionButton>
    );
  }

  const action = cta.action as 'contactUs' | 'testDrive' | 'consultation';
  return (
    <ActionButton
      action={action}
      text={cta.text}
      modalTitle={cta.modalTitle}
      modalButtonText={cta.modalButtonText}
      extraPayload={cta.extraPayload}
      structureUrl={cta.structureUrl}
      branchCompanyId={cta.branchCompanyId}
      className={className}
    >
      {children}
    </ActionButton>
  );
}
