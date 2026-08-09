import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';
import { DetailedInquiryContact } from '../detailed-inquiry-form';

export default function DetailedInquiryContacts({
  contacts,
  className,
  iconClassName,
}: {
  contacts: DetailedInquiryContact[];
  className?: string;
  iconClassName?: string;
}) {
  return (
    <ul className={cn('ms-0 flex list-none flex-col font-light', className)}>
      {contacts.map(contact => (
        <li key={contact.text} className="flex items-center gap-3">
          {/* decorative — the label beside it carries the meaning */}
          <CustomImage
            alt=""
            src={contact.icon}
            className={cn(
              'shrink-0 [&_img]:object-contain! [&_img]:object-center',
              iconClassName
            )}
          />
          {contact.href ? (
            <a
              href={contact.href}
              className="hover:underline"
              dangerouslySetInnerHTML={{ __html: contact.text }}
            />
          ) : (
            <span dangerouslySetInnerHTML={{ __html: contact.text }} />
          )}
        </li>
      ))}
    </ul>
  );
}
