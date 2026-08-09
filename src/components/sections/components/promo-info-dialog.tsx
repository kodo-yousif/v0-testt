'use client';

import { ReactNode, useState } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { PhoneIcon, XIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import CustomImage from '@/components/general/custom-image';
import { PromoDialogData } from '@/types/promotion';

type ParagraphBlock = { type: 'paragraph'; text: string; lead?: boolean };
type ListBlock = {
  type: 'list';
  style?: 'bullet' | 'numbered';
  items: string[];
};
type DividerBlock = { type: 'divider' };
type HeadingBlock = { type: 'heading'; text: string; emphasis?: boolean };
type SubheadingBlock = { type: 'subheading'; text: string };
type TableBlock = { type: 'table'; columns: string[]; rows: string[][] };
type PhoneBlock = { type: 'phone'; number: string; href: string };
type SectionBlock = {
  type: 'section';
  heading: string;
  blocks?: DialogBlock[];
};
type ContactsBlock = {
  type: 'contacts';
  title?: string;
  items: [string, string][];
};

type DialogBlock =
  | ParagraphBlock
  | ListBlock
  | DividerBlock
  | HeadingBlock
  | SubheadingBlock
  | TableBlock
  | PhoneBlock
  | SectionBlock
  | ContactsBlock;

type Props = {
  data: PromoDialogData;
  children: ReactNode;
};

const linkClasses =
  '[&_a]:text-white/80 [&_a]:underline-offset-4 [&_a]:transition [&_a]:hover:text-white [&_a]:underline';
const bodyTextClasses = `text-[14px] leading-6 text-white md:text-[16px] md:leading-normal ${linkClasses}`;
const leadTextClasses = `text-[15px] leading-[1.7] text-white md:text-[18px] ${linkClasses}`;

/**
 * Typography for the CMS's rich-text `body`. The block renderers below style each element
 * individually; this reproduces the same scale for the equivalent HTML tags, because a WYSIWYG
 * body arrives as plain `<p>` / `<h2>` / `<ul>` / `<table>` carrying no classes of its own.
 *
 * `overflow-x-auto` sits on the wrapper rather than on each table (the block renderer wraps its
 * own), so a wide pricing table scrolls instead of stretching the dialog.
 */
const bodyProseClasses = [
  'min-w-0 space-y-4 overflow-x-auto text-white',
  '[&_p]:text-[14px] [&_p]:leading-6 md:[&_p]:text-[16px] md:[&_p]:leading-normal',
  '[&_p.lead]:text-[15px] [&_p.lead]:leading-[170%] md:[&_p.lead]:text-[18px]',
  '[&_h2]:pt-4 [&_h2]:text-[20px] [&_h2]:leading-[170%] md:[&_h2]:pt-10 md:[&_h2]:text-[26px]',
  '[&_h2_strong]:font-semibold [&_h2_strong]:uppercase',
  '[&_h3]:pt-2 [&_h3]:text-[18px] [&_h3]:leading-normal md:[&_h3]:text-[20px]',
  '[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:space-y-1.5 [&_ol]:space-y-1.5 [&_ul]:ps-6 [&_ol]:ps-6',
  '[&_li]:pl-1 [&_li]:text-[14px] [&_li]:leading-6 [&_li]:marker:text-white/60 md:[&_li]:text-[16px]',
  '[&_table]:w-full [&_table]:min-w-180 [&_table]:border-collapse [&_table]:text-center',
  '[&_th]:border-y-[0.5px] [&_th]:border-white [&_th]:px-2 [&_th]:py-5 [&_th]:text-[13px] [&_th]:font-normal [&_th]:text-[#acacac] md:[&_th]:text-[15px]',
  '[&_td]:border-b-[0.5px] [&_td]:border-white [&_td]:px-2 [&_td]:py-4 [&_td]:text-[15px] [&_td]:leading-[170%] [&_td]:whitespace-nowrap md:[&_td]:text-[18px]',
  '[&_hr]:border-white/15',
  linkClasses,
].join(' ');

function html(value: string, className: string) {
  return (
    <div className={className} dangerouslySetInnerHTML={{ __html: value }} />
  );
}

function renderBlock(block: DialogBlock, key: string) {
  switch (block.type) {
    case 'paragraph':
      return (
        <div key={key}>
          {html(block.text, block.lead ? leadTextClasses : bodyTextClasses)}
        </div>
      );

    case 'list': {
      const isNumbered = block.style === 'numbered';
      if (isNumbered) {
        return (
          <ol
            key={key}
            className={`list-decimal space-y-1.5 ps-6 ${bodyTextClasses}`}
          >
            {block.items.map((value, index) => (
              <li
                key={`${key}-${index}`}
                className="pl-1 marker:text-white/60"
                dangerouslySetInnerHTML={{ __html: value }}
              />
            ))}
          </ol>
        );
      }
      return (
        <ul key={key} className={`space-y-1.5 ${bodyTextClasses}`}>
          {block.items.map((value, index) => (
            <li key={`${key}-${index}`} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/60" />
              <span dangerouslySetInnerHTML={{ __html: value }} />
            </li>
          ))}
        </ul>
      );
    }

    case 'divider':
      return <hr key={key} className="my-1 border-white/15" />;

    case 'heading':
      return (
        <h2
          key={key}
          className={cn(
            'pt-4 text-[20px] leading-[170%] md:pt-10 md:text-[26px]',
            block.emphasis && 'font-semibold uppercase'
          )}
          dangerouslySetInnerHTML={{ __html: block.text }}
        />
      );

    case 'subheading':
      return (
        <h3
          key={key}
          className="pt-2 text-[18px] leading-normal md:text-[20px]"
          dangerouslySetInnerHTML={{ __html: block.text }}
        />
      );

    case 'table':
      return (
        <div key={key} className="overflow-x-auto">
          <table className="w-full min-w-180 border-collapse text-center">
            <thead>
              <tr className="border-y-[0.5px] border-white">
                {block.columns.map((column, index) => (
                  <th
                    key={`${key}-h-${index}`}
                    className="px-2 py-5 text-[13px] leading-normal font-normal text-[#acacac] md:text-[15px]"
                    dangerouslySetInnerHTML={{ __html: column }}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr
                  key={`${key}-r-${rowIndex}`}
                  className="border-b-[0.5px] border-white"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${key}-r-${rowIndex}-${cellIndex}`}
                      className="px-2 py-4 text-[15px] leading-[170%] whitespace-nowrap md:text-[18px]"
                      dangerouslySetInnerHTML={{ __html: cell }}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'phone':
      return (
        <a
          key={key}
          href={block.href}
          className="flex w-fit items-center gap-3 text-white"
        >
          <PhoneIcon
            className="size-7 fill-current md:size-9"
            strokeWidth={0}
          />
          <span
            className="text-[36px] leading-none font-bold tracking-[-0.53px] md:text-[48px]"
            dangerouslySetInnerHTML={{ __html: block.number }}
          />
        </a>
      );

    case 'section':
      return (
        <section key={key} className="space-y-3">
          <h2 className="flex items-start gap-2 text-[16px] font-medium md:text-[18px]">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/80" />
            <span dangerouslySetInnerHTML={{ __html: block.heading }} />
          </h2>
          {block.blocks && block.blocks.length > 0 && (
            <div className="space-y-3 ps-4">
              {block.blocks.map((child, index) =>
                renderBlock(child, `${key}-${index}`)
              )}
            </div>
          )}
        </section>
      );

    case 'contacts':
      return (
        <div key={key} className="space-y-3">
          {block.title && html(block.title, bodyTextClasses)}
          <div className="space-y-3">
            {block.items.map(([label, value], index) => (
              <div key={`${key}-${index}`} className="flex flex-col">
                <div
                  className="flex items-center gap-2 text-[14px] leading-6 font-semibold text-white md:text-[15px]"
                  dangerouslySetInnerHTML={{ __html: `• ${label}` }}
                />
                {html(value, bodyTextClasses)}
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}

export default function PromoInfoDialog({ children, data }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  // The promotions hero shares ONE dialog across a slideshow that keeps
  // advancing behind the overlay, so `data` can change while the dialog is
  // open. Snapshot it on open: the visitor keeps reading the promo they
  // actually clicked, and the snapshot outlives the close animation instead of
  // swapping content as the dialog fades out. Callers with a fixed `data`
  // (cards, promo hero) are unaffected — the snapshot equals the prop.
  const [shownData, setShownData] = useState(data);
  const blocks = (shownData?.blocks ?? []) as DialogBlock[];

  const handleOpenChange = (open: boolean) => {
    if (open) setShownData(data);
    setIsOpen(open);
  };

  return (
    <AlertDialog onOpenChange={handleOpenChange} open={isOpen}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      {/* Backdrop tint stays at the default /50: this dialog opens from the
          hero (dark photo behind) AND from the cards (white section behind),
          and at /25 the white body copy measures 2.9:1 over the light one. */}
      <AlertDialogContent
        overlayClassName="bg-black/50 backdrop-blur-[10px]"
        onOverlayClick={() => setIsOpen(false)}
        onOpenAutoFocus={e => e.preventDefault()}
        className="max-h-[90dvh] w-full max-w-[min(95dvw,1240px)]! overflow-auto rounded-[7px] border border-white bg-black/20! p-6! pr-10! text-white shadow-lg backdrop-blur-[6px] md:p-12! xl:px-25! xl:py-16.25!"
      >
        <button
          type="button"
          className="absolute inset-e-4 top-3 cursor-pointer text-white/80 hover:text-white"
          onClick={() => setIsOpen(false)}
        >
          <XIcon />
        </button>

        {/* The dialog's own heading doubles as its accessible name, so it lives
            inside the content — an empty `AlertDialogTitle` parked next to the
            trigger used to leave a blank <h2> in the page's markup on every
            slide and card. */}
        <AlertDialogTitle
          className="pr-8 text-[22px] leading-[140%] font-semibold md:text-[36px] md:leading-normal"
          dangerouslySetInnerHTML={{ __html: shownData?.title || '' }}
        />
        <div>
          {!!shownData?.image && (
            // StaticIImage prefixes the CDN base + appends the CMS SAS, which is right for a
            // blob-RELATIVE path from content JSON but mangles the absolute, already-signed URL
            // the CMS feed returns. Decide per value, as branch-card and models-price-cards do.
            <CustomImage
              StaticIImage={!/^https?:\/\//i.test(shownData.image)}
              src={shownData?.image}
              className="aspect-3630/2046! w-full"
            />
          )}
        </div>
        {shownData?.body ? (
          <div
            className={bodyProseClasses}
            dangerouslySetInnerHTML={{ __html: shownData.body }}
          />
        ) : (
          <div className="min-w-0 space-y-4">
            {blocks.map((block, index) => renderBlock(block, `block-${index}`))}
          </div>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
