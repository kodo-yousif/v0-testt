'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ModelViewerElement } from '@google/model-viewer';
import { resolveAssetUrl } from '@/lib/asset-url';
import { cn } from '@/lib/utils';

export type Car360ViewerProps = {
  /**
   * glTF binary. Keep it free of Draco/KTX2 compression — model-viewer pulls
   * those decoders off a Google CDN, and everything here has to be self-hosted.
   * Mesh quantisation and WebP textures are fine: three.js decodes both itself.
   */
  src: string;
  alt: string;
  /** Still shown while the model streams in — pass the active colour's photo. */
  poster: string;
  /** Repaints every model material whose name starts with one of these. */
  paintMaterials: string[];
  /** Any CSS colour; applied to the paint materials' base colour factor. */
  paintColor: string;
  loadingLabel: string;
  /** Called when WebGL, the bundle or the model itself is unavailable, so the
   *  caller can fall back to the flat photo it already renders underneath. */
  onFailed: () => void;
  className?: string;
};

/**
 * three.js dropped WebGL1 well before the version model-viewer ships, so a
 * WebGL2 context is the real floor here (Safari has had it since 15).
 */
function supportsWebGL2() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

/**
 * Interactive 360° stage for a single vehicle. The model-viewer bundle and the
 * .glb are both fetched on demand — nothing 3D is downloaded until a visitor
 * actually opens the viewer.
 */
export default function Car360Viewer({
  src,
  alt,
  poster,
  paintMaterials,
  paintColor,
  loadingLabel,
  onFailed,
  className,
}: Car360ViewerProps) {
  const viewerRef = useRef<ModelViewerElement | null>(null);
  const [defined, setDefined] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Keeps the effects below off `onFailed`'s identity, which callers rarely
  // memoise.
  const failedRef = useRef(onFailed);
  failedRef.current = onFailed;

  // The bundle registers custom elements and reads `window` at module scope, so
  // it can only be imported on the client — and only once the viewer is asked
  // for, which keeps it out of every other page's JS.
  useEffect(() => {
    let alive = true;

    if (!supportsWebGL2()) {
      failedRef.current();
      return;
    }

    import('@google/model-viewer')
      .then(() => customElements.whenDefined('model-viewer'))
      .then(() => {
        if (alive) setDefined(true);
      })
      .catch(() => {
        if (alive) failedRef.current();
      });

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  // Arrays arrive fresh from content JSON on every render, so the effects key
  // off the joined value rather than the identity.
  const paintKey = paintMaterials.join('|');

  const repaint = useCallback(() => {
    const materials = viewerRef.current?.model?.materials;
    if (!materials) return;

    const prefixes = paintKey.split('|');
    for (const material of materials) {
      if (!prefixes.some(prefix => material.name.startsWith(prefix))) continue;
      try {
        material.ensureLoaded();
        material.pbrMetallicRoughness.setBaseColorFactor(paintColor);
      } catch {
        // Materials bound to an inactive glTF variant can't always be
        // resolved. The ones actually on screen can, and that's what shows.
      }
    }
  }, [paintKey, paintColor]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!defined || !viewer) return;

    const onLoad = () => {
      setLoaded(true);
      repaint();
    };
    const onError = () => failedRef.current();

    viewer.addEventListener('load', onLoad);
    viewer.addEventListener('error', onError);
    return () => {
      viewer.removeEventListener('load', onLoad);
      viewer.removeEventListener('error', onError);
    };
  }, [defined, repaint]);

  // Colour changes arrive while the model is already up.
  useEffect(() => {
    if (loaded) repaint();
  }, [loaded, repaint]);

  return (
    <div className={cn('relative bg-white', className)}>
      {defined && (
        <model-viewer
          ref={viewerRef}
          src={resolveAssetUrl(src)}
          alt={alt}
          poster={resolveAssetUrl(poster)}
          loading="eager"
          reveal="auto"
          exposure="1.05"
          shadow-intensity="1.3"
          shadow-softness="0.85"
          environment-image="neutral"
          camera-controls=""
          disable-pan=""
          // Vertical swipes keep scrolling the page; only horizontal drags
          // orbit. Without this the section traps scroll on touch devices.
          touch-action="pan-y"
          camera-orbit="-32deg 76deg 92%"
          min-camera-orbit="auto 55deg auto"
          max-camera-orbit="auto 89deg auto"
          interaction-prompt="none"
          {...(reduceMotion
            ? {}
            : {
                'auto-rotate': '' as const,
                'auto-rotate-delay': '600',
                'rotation-per-second': '20deg',
              })}
          className="size-full [--poster-color:transparent]"
        />
      )}

      {!loaded && (
        <div
          role="status"
          className="absolute inset-x-0 bottom-4 text-center text-[13px] font-light text-[#7A7A7A]"
          dangerouslySetInnerHTML={{ __html: loadingLabel }}
        />
      )}
    </div>
  );
}
