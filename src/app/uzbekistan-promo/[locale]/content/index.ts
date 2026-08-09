import type { PageMeta } from '@/types/page-meta';
import ru from './ru.json';
import ruMeta from './ru-meta.json';

// ru is the tenant's only locale and the source of truth.
export const content = { ru } satisfies Record<string, typeof ru>;

export const meta = { ru: ruMeta } satisfies Record<string, PageMeta>;
