'use client';

import {
  Dispatch,
  ReactNode,
  RefObject,
  SetStateAction,
  useEffect,
  useState,
} from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';

export type GeneralDialogRef = RefObject<{
  setIsOpen: Dispatch<SetStateAction<boolean>>;
} | null>;

type GeneralDialogProps = {
  id?: string;
  className?: string;
  trigger?: ReactNode;
  onOpen?: () => void;
  children?: ReactNode;
  onClose?: () => void;
  ref?: GeneralDialogRef;
  closeOnOutsideClick?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  contentProps?: Record<string, any>;
};

export default function GeneralDialog({
  id,
  ref,
  onOpen,
  onClose,
  trigger,
  children,
  className,
  contentProps = {},
  closeOnOutsideClick = true,
}: GeneralDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeDialog = () => closeOnOutsideClick && setIsOpen(false);

  useEffect(() => {
    if (id) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      window[id] = setIsOpen;
    }

    return () => {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      if (window && id) delete window[id];
    };
  }, [id]);

  useEffect(() => {
    if (ref) ref.current = { setIsOpen };

    if (!isOpen) onClose?.();
    else onOpen?.();
  }, [isOpen, onClose, onOpen, ref]);

  return (
    <AlertDialog onOpenChange={setIsOpen} open={isOpen}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
      <AlertDialogTitle className="hidden" />
      <AlertDialogContent
        variant="tca-dialog"
        className={className}
        onOverlayClick={closeDialog}
        onOpenAutoFocus={e => e.preventDefault()}
        {...contentProps}
      >
        <AlertDialogHeader className="hidden">
          <AlertDialogTitle />
          <AlertDialogDescription />
        </AlertDialogHeader>

        {children}
      </AlertDialogContent>
    </AlertDialog>
  );
}
