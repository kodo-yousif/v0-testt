'use client';

import { ReactElement, ReactNode } from 'react';
import GeneralDialog from '../general/general-dialog';
import { AlertDialogCancel } from '../ui/alert-dialog';
import { XIcon } from 'lucide-react';

type Props = {
  id: string;
  trigger?: ReactNode;
  onClose?: () => void;
  children?: ReactElement;
};

export default function ToyotaDialog({
  id,
  trigger,
  children,
  onClose,
}: Props) {
  const modalId = `${id}-modal`;

  return (
    <GeneralDialog
      id={modalId}
      onClose={onClose}
      trigger={trigger}
      className="flex max-h-[90vh]! w-[90vw]! max-w-[90vw] flex-col gap-4 overflow-hidden sm:w-[650px]! md:w-175! lg:w-200! xl:w-225!"
    >
      <>
        <AlertDialogCancel className="close-icon absolute top-6 right-6 z-10 size-6 w-fit rounded-full border-2 border-white bg-transparent p-0! text-white shadow shadow-black/30 md:top-8 md:right-8 md:size-8">
          <XIcon className="size-full" />
        </AlertDialogCancel>

        {children}
      </>
    </GeneralDialog>
  );
}
