/**
 * Shape of the per-page `content/<locale>-meta.json` files.
 * Consumed by `createPageMetadata` (src/lib/create-page-metadata.ts).
 */
export type PageMeta = {
  title: string;
  description: string;
  keywords?: string[];
  /** Absolute URL or path under /public */
  ogImage?: string;
};
