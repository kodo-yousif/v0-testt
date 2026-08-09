'use client';
import CustomImage from '@/components/general/custom-image';
import ToyotaBox from '@/components/general/toyota-box';
import ToyotaButton from '@/components/general/toyota-button';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ManagerCard, ManagerTab } from '../tabbed-cards';

function Card({
  item,
  idx,
  keyPrefix,
}: {
  item: ManagerCard;
  idx: number;
  keyPrefix: string;
}) {
  return (
    <motion.div
      exit={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 10 }}
      transition={{ delay: idx * 0.1 }}
      key={`${keyPrefix}-${idx}`}
      className="relative z-10 flex flex-col overflow-hidden bg-white shadow-lg"
    >
      <div className="aspect-348/198! w-full shrink-0">
        <CustomImage
          className="aspect-348/198 bg-linear-900 from-[rgba(0,0,0,0.05)] to-[rgba(0,0,0,0.15)]"
          src={item.image}
        />
      </div>
      <ToyotaBox className="mt-1.25 flex flex-1 flex-col justify-between py-2 ps-4 shadow-none! transition duration-500 md:mt-2.25 md:p-5! md:pt-4!">
        <div>
          <div
            className="text-[13px]! text-[#464646] md:text-[24px]!"
            dangerouslySetInnerHTML={{ __html: item.title }}
          />
          <div
            className="mt-3 hidden text-[12px]! font-light md:block"
            dangerouslySetInnerHTML={{ __html: item.description }}
          />
        </div>
        <div
          className="mt-1.25 text-[8px]! text-[#9c9c9c] md:mt-6 md:text-[16px]!"
          dangerouslySetInnerHTML={{ __html: item.subtitle }}
        />
      </ToyotaBox>
    </motion.div>
  );
}

export default function TabbedCardsContent({ tabs }: { tabs: ManagerTab[] }) {
  const [selected, setSelected] = useState(0);
  const tab = tabs[selected];

  return (
    <div>
      <div className="mt-7.5 flex flex-wrap justify-center gap-4">
        {tabs.map((t, idx) => (
          <ToyotaButton
            key={idx}
            noHoverStyle
            text={t.label}
            onClick={() => setSelected(idx)}
            variant={selected === idx ? 'primary' : 'outline'}
            className="h-10 min-h-0! min-w-47.25! p-0! px-0.5! text-[14px]! md:h-12.5! md:w-62.5! md:text-[16px]!"
          />
        ))}
      </div>

      <div className="standard-padding mt-6 grid grid-cols-2 items-stretch gap-3 md:grid-cols-3 md:gap-10.5 lg:grid-cols-4">
        <AnimatePresence mode="wait">
          {(() => {
            const nodes: React.ReactNode[] = [];
            let flatIdx = 0;

            tab.ungrouped.forEach(item => {
              const i = flatIdx++;
              nodes.push(
                <Card
                  key={`tab-${selected}-u-${i}`}
                  item={item}
                  idx={i}
                  keyPrefix={`tab-${selected}-u`}
                />
              );
            });

            tab.groups.forEach((group, gi) => {
              if (!group.cards.length) return;

              const headingIdx = flatIdx++;
              nodes.push(
                <motion.div
                  key={`tab-${selected}-g-${gi}-h`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: headingIdx * 0.1 }}
                  style={{ gridColumn: '1 / -1' }}
                  className="mt-2 -mb-2 text-center text-[18px] font-light md:mt-4 md:-mb-4 md:text-[22px]"
                  dangerouslySetInnerHTML={{ __html: group.title }}
                />
              );

              group.cards.forEach(item => {
                const i = flatIdx++;
                nodes.push(
                  <Card
                    key={`tab-${selected}-g-${gi}-${i}`}
                    item={item}
                    idx={i}
                    keyPrefix={`tab-${selected}-g-${gi}`}
                  />
                );
              });
            });

            return nodes;
          })()}
        </AnimatePresence>
      </div>
    </div>
  );
}
