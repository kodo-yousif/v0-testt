import { Locale } from 'next-intl';

import type {
  ManagerCard,
  ManagerTab,
} from '@/components/sections/lists/tabbed-cards';
import { CMS_BASE_URL } from './general';
import { PhotoObject } from './types';
import type { CmsTenant } from './tenant';

type ApiTeamMember = {
  ID: string;
  Order: number;
  Name: string;
  Position: string | null;
  Description: string | null;
  Image: PhotoObject[] | null;
  ImageAlt: string | null;
  Tab: string | null;
  Group: string | null;
  StartDate: string | null;
  EndDate: string | null;
  Tenants: CmsTenant[];
};

const fileUrl = (files: PhotoObject[] | null | undefined): string =>
  files?.[0]?.Url || '';

const withLineBreaks = (text: string): string =>
  text.replace(/\r?\n/g, '<br />');

async function fetchTeamMembers(
  tenant: CmsTenant,
  locale: Locale
): Promise<ApiTeamMember[]> {
  const url = `${CMS_BASE_URL}/website/team-members?tenant=${tenant}&accept-language=${locale}`;

  const res = await fetch(url, {
    cache: 'no-store',
    headers: {
      Accept: 'application/json',
      'Accept-Language': locale,
    },
  });

  if (!res.ok) {
    console.error(
      `Team member request failed: ${res.status} ${res.statusText}`
    );
    return [];
  }

  const data = await res.json();

  if (!Array.isArray(data)) {
    console.error('Team member response was not an array');
    return [];
  }

  return data as ApiTeamMember[];
}

const toCard = (item: ApiTeamMember): ManagerCard => ({
  title: item.Name,
  subtitle: withLineBreaks(item.Position || ''),
  description: item.Description || '',
  image: fileUrl(item.Image),
});

export type GroupHeading = { match: string; html: string };

export default async function getManagerTabs(
  tenant: CmsTenant,
  locale: Locale,
  groupHeadings: readonly GroupHeading[] = []
): Promise<ManagerTab[]> {
  try {
    const data = await fetchTeamMembers(tenant, locale);

    const ordered = [...data]
      .filter(item => item?.Name)
      .sort((a, b) => a.Order - b.Order);

    const tabs = new Map<
      string,
      { ungrouped: ManagerCard[]; groups: Map<string, ManagerCard[]> }
    >();

    for (const item of ordered) {
      const label = item.Tab || '';

      let tab = tabs.get(label);

      if (!tab) {
        tab = { ungrouped: [], groups: new Map() };
        tabs.set(label, tab);
      }

      if (!item.Group) {
        tab.ungrouped.push(toCard(item));
        continue;
      }

      const cards = tab.groups.get(item.Group) ?? [];
      cards.push(toCard(item));
      tab.groups.set(item.Group, cards);
    }

    return [...tabs].map(([label, tab]) => ({
      label,
      ungrouped: tab.ungrouped,
      groups: [...tab.groups].map(([key, cards]) => ({
        title: groupHeadings.find(h => h.match === key)?.html ?? key,
        cards,
      })),
    }));
  } catch (error) {
    console.error('Error fetching team members:', error);
    return [];
  }
}
