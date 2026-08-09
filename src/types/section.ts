import type { ReactNode } from 'react';

/**
 * Base props shared by every migrated section (src/components/sections/).
 * `id` is the wrapper/anchor id — the ONLY prop common to all sections.
 * Everything else is tailored per component; never reuse the CMS-era
 * StaticSectionProps in migrated sections.
 */
export type SectionBaseProps = {
  id?: string;
};

/**
 * Scrim layers painted over a banner's image, behind its copy.
 *
 * Banners are reused across pages and tenants, and the darkening a hero needs is
 * a property of the photo, not of the banner — a shot that is bright where the
 * title sits needs more than one that is already dark there. So the page composes
 * the layers and passes them in; a banner never ships its own. Omitted means no
 * scrim at all, which is correct for pre-darkened photography.
 *
 * Each layer is an absolutely-positioned element with `-z-10`, sized in % of the
 * banner so it tracks the 16:9 frame at every width. Give mobile and desktop
 * their own layers (`sm:hidden` / `hidden sm:block`) rather than one compromise.
 */
export type BannerOverlayProps = {
  overlays?: ReactNode;
};
