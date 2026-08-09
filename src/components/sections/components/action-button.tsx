'use client';

import { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import ToyotaButton from '@/components/general/toyota-button';
import ContactUs from '@/components/modals/contact-us';
import GetAConsultation from '@/components/modals/get-a-consultation';
import TestDrive from '@/components/modals/test-drive';
import { scrollToSection } from '@/lib/scroll-to-sections';

type UrlAction = {
  action: 'url';
  /** URL or `#section-id` anchor (smooth-scrolls in place). */
  url: string;
};

type ModalAction = {
  action: 'contactUs' | 'testDrive' | 'consultation';
  modalTitle?: string;
  modalButtonText?: string;
  /** Extra fields merged into the modal's form submission (e.g. `{ vehicle: 'Camry' }`). */
  extraPayload?: Record<string, unknown>;
  /** Structure JSON to open the form with, overriding the tenant's own slot —
   *  the escape hatch for one page that needs a different structure than the
   *  rest of its site. Root-relative (`/forms/uzbekistan/contact-us.json`). */
  structureUrl?: string;
  /** Identity company id — narrows the modal's dealer dropdown to that
   *  company's branches. Set by a page that belongs to one dealer. */
  branchCompanyId?: string;
};

export type ActionButtonProps = {
  className?: string;
  /** Label for the default ToyotaButton rendered when no children are given. */
  text?: string;
  children?: ReactNode;
} & (UrlAction | ModalAction);

export default function ActionButton(props: ActionButtonProps) {
  const { className, text, children } = props;
  const trigger = children ?? (
    <ToyotaButton className={className} text={text ?? ''} />
  );

  if (props.action === 'url') {
    const { url } = props;
    return (
      <Link
        className={className}
        href={url}
        onClick={() => url.startsWith('#') && scrollToSection(url)}
      >
        {trigger}
      </Link>
    );
  }

  const Modal = {
    contactUs: ContactUs,
    testDrive: TestDrive,
    consultation: GetAConsultation,
  }[props.action];

  return (
    <Modal
      ModalTitle={props.modalTitle}
      ModalButtonText={props.modalButtonText}
      extraPayload={props.extraPayload}
      structureUrl={props.structureUrl}
      branchCompanyId={props.branchCompanyId}
    >
      {trigger}
    </Modal>
  );
}
