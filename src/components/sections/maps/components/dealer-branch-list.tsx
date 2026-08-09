'use client';

import { ReactElement, useEffect, useState } from 'react';
import formatHours from '@/lib/format-hours';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { EarthIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { CompanyBranch } from '@/lib/cms/types';

const dealerColumns: string[] = ['Email', 'Phone', 'Address'] as const;

const columnIcons: Record<(typeof dealerColumns)[number], ReactElement> = {
  Email: <EarthIcon className="size-[14px] xl:size-[16px]" />,
  Phone: <PhoneIcon className="size-[14px] xl:size-[16px]" />,
  Address: <MapPinIcon className="size-[14px] xl:size-[16px]" />,
};

export default function BranchList({
  branches,
  onSelectBranch,
  selectedCountry,
}: {
  selectedCountry: string;
  branches: CompanyBranch[];
  onSelectBranch: (branchId: string) => void;
}) {
  const [activeBranch, setActiveBranch] = useState<string>(branches[0]?.ID);

  const handleSelectBranch = (branchId: string) => {
    setActiveBranch(branchId);
    onSelectBranch(branchId);
  };

  useEffect(() => {
    setActiveBranch(branches[0]?.ID);
  }, [branches, selectedCountry]);

  return (
    <Accordion
      collapsible
      type="single"
      className="w-full"
      value={activeBranch}
      onValueChange={handleSelectBranch}
    >
      {branches.map((branch: CompanyBranch) => (
        <AccordionItem
          key={branch.ID}
          value={branch.ID}
          className="relative rounded-none border-b border-[#a9a9a9] last:border-none"
        >
          <AccordionTrigger
            hideIcon
            className="flex h-[42px] cursor-pointer items-center py-0! text-[14px] data-[state=open]:pointer-events-none xl:h-[66px] xl:text-[22px] [&[data-state=open]_.dealer-hours]:text-black [&[data-state=open]_.dealer-hours_span]:text-primary [&[data-state=open]_.dealer-name]:text-black [&[data-state=open]_.dealer-name]:after:opacity-100"
          >
            <div className="flex w-full items-center justify-between gap-2 overflow-hidden lg:gap-4">
              <div
                title={branch?.Name || ''}
                className="dealer-name toyota-book relative shrink-0 text-black/50 uppercase transition-all duration-500 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-primary after:opacity-0 after:transition-opacity after:duration-500 xl:after:hidden!"
                dangerouslySetInnerHTML={{ __html: branch.Name }}
              />

              <div
                title={branch?.WorkingHours || ''}
                className="dealer-hours line-clamp-1 text-[11px] text-black/50 transition-all duration-500 xl:text-[18px] [&_span]:text-[14px] [&_span]:font-semibold [&_span]:text-primary/70 [&_span]:transition-all [&_span]:duration-500 xl:[&_span]:text-[22px]"
                dangerouslySetInnerHTML={{
                  __html: formatHours(branch?.WorkingHours),
                }}
              />
            </div>
          </AccordionTrigger>
          <AccordionContent className="[&[data-state=closed]_.dealers]:opacity-0">
            <div className="dealers flex flex-col pb-4 transition duration-500 xl:-mt-2">
              {dealerColumns.map(key => (
                <div
                  key={key}
                  className="flex min-h-8 items-center gap-2 border-b border-black/70 py-2 text-[#4c4c4c] first:pt-0! last:border-none xl:min-h-11"
                >
                  {columnIcons[key]}
                  <div
                    className="toyota-book text-[13px] text-black/70 xl:text-[16px]"
                    dangerouslySetInnerHTML={{
                      __html: String(
                        branch[key as keyof CompanyBranch] || '---'
                      ),
                    }}
                  />
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
