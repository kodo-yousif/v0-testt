import {
  BLOB_ASSETS_BASE_URL,
  BLOB_ASSETS_PREFIX,
  CMS_SAS,
} from '@/lib/configs';

/**
 * Turns a blob-hosted content path into a fully signed CDN URL.
 *
 * Site images and 3D models live in the `tca-website` blob container under
 * `site-assets/`, mirroring the old `public/` tree. Content JSON stores the
 * short path (`/site-assets/main/hev/hev.avif`) and this resolves it to
 * `<cdn>/tca-website/site-assets/main/hev/hev.avif<sas>` at render time, so the
 * SAS lives in exactly one place instead of being baked into ~500 JSON values.
 *
 * The container is not anonymously readable — a URL without the SAS gets a 409,
 * not a 404 — so every blob path must go through here.
 *
 * Anything else (a remaining `public/` path, an absolute CMS URL, undefined)
 * passes through untouched, which keeps this safe to call unconditionally.
 */
export function resolveAssetUrl(src?: string): string | undefined {
  if (!src?.startsWith(BLOB_ASSETS_PREFIX)) return src;

  return `${BLOB_ASSETS_BASE_URL}/tca-website${src.replaceAll(' ', '%20')}${CMS_SAS}`;
}
