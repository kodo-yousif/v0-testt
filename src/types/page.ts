/**
 * Props of a page under a `[locale]` segment.
 *
 * Pages don't declare `generateStaticParams` themselves — the segment's
 * layout does, and in Next.js layout-level params apply to every page below.
 */
export type LocalePageProps = {
  params: Promise<{ locale: string }>;
};
