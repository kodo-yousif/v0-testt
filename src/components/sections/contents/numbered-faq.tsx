'use client';

import SectionHeading from '@/components/general/section-heading';
import ToyotaButton from '@/components/general/toyota-button';
import { cn } from '@/lib/utils';
import { Montserrat } from 'next/font/google';
import { useId, useState } from 'react';
import { SectionBaseProps } from '@/types/section';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100', '300'],
});

/** Rows past this count start collapsed behind the toggle. */
const VISIBLE_COUNT = 3;

type FaqItem = {
  /** Question. HTML allowed so a keyword can carry the bold accent (`<strong>`). */
  title: string;
  description: string;
};

export type NumberedFaqProps = SectionBaseProps & {
  title: string;
  items: FaqItem[];
  /** Labels for the expand/collapse button under the list. The button only
      renders when there are more than 3 items — a shorter list is fully visible,
      so it has nothing to reveal. */
  toggle?: {
    moreText: string;
    lessText: string;
  };
};

export default function NumberedFaq({
  id,
  title,
  items,
  toggle,
}: NumberedFaqProps) {
  const [expanded, setExpanded] = useState(false);
  const uid = useId();

  const overflowCount = Math.max(items.length - VISIBLE_COUNT, 0);
  const collapses = overflowCount > 0 && Boolean(toggle);
  // The hidden rows are what the button opens; ARIA takes them as an id list.
  const overflowIds = Array.from(
    { length: overflowCount },
    (_, i) => `${uid}-row-${VISIBLE_COUNT + i}`
  ).join(' ');
  // The list never ends on a rule, so the divider drops from whichever row is
  // currently last on screen — item 3 while collapsed, the real last one once open.
  const lastVisibleIdx =
    collapses && !expanded ? VISIBLE_COUNT - 1 : items.length - 1;

  return (
    <section id={id} className="standard-padding container">
      <SectionHeading
        noPadding
        title={title}
        classNames="[&_.title]:text-left!"
      />

      <ol className="list-none">
        {items.map((item, idx) => {
          // Collapsed rows stay in the DOM at zero height (crawlable, and the
          // 0fr→1fr grid row is what animates); only their height is hidden.
          const collapsible = collapses && idx >= VISIBLE_COUNT;

          return (
            <li
              key={item.title + idx}
              id={collapsible ? `${uid}-row-${idx}` : undefined}
              className={cn(
                'grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none',
                collapsible && !expanded ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className={cn(
                    'flex items-start gap-4 py-4 md:gap-8 md:py-5',
                    idx !== lastVisibleIdx && 'border-b border-[#D9D9D9]'
                  )}
                >
                  <span
                    aria-hidden
                    className={`${montserrat.className} w-28 shrink-0 text-[90px] leading-none font-thin text-primary md:w-35 md:text-[110px]`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <h3
                      dangerouslySetInnerHTML={{ __html: item.title }}
                      className="text-[18px] leading-snug font-light tracking-wide text-black uppercase md:text-[27px]"
                    />
                    <div
                      className="mt-1.5 text-[12px] leading-relaxed font-light text-[#404040] md:text-[17px]"
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {toggle && overflowCount > 0 && (
        <div className="flex justify-center">
          <div>
            <ToyotaButton
              squeeze
              type="button"
              variant="outline"
              aria-expanded={expanded}
              aria-controls={overflowIds}
              onClick={() => setExpanded(open => !open)}
              text={expanded ? toggle.lessText : toggle.moreText}
              className="w-full text-[14px]! font-light! md:text-[16px]!"
            />
          </div>
        </div>
      )}
    </section>
  );
}
