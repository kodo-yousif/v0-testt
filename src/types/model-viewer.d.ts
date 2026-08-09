import type { ModelViewerElement } from '@google/model-viewer';
import type { DetailedHTMLProps, HTMLAttributes } from 'react';

/**
 * `<model-viewer>` is a custom element, so React has to be told which
 * attributes it takes. Only the ones this site sets are listed — anything else
 * is driven imperatively through the element ref.
 *
 * Every name below is hyphenated on purpose: React routes hyphenated props
 * through `setAttribute`, which is what model-viewer's Lit converters read.
 * Boolean attributes are typed as `''` because Lit reads *any* present value as
 * true — passing `false` would switch them ON. Omit the prop to disable one.
 */
type ModelViewerAttributes = DetailedHTMLProps<
  HTMLAttributes<ModelViewerElement>,
  ModelViewerElement
> & {
  src?: string;
  alt?: string;
  poster?: string;
  reveal?: 'auto' | 'interaction' | 'manual';
  loading?: 'auto' | 'lazy' | 'eager';
  exposure?: string;
  'shadow-intensity'?: string;
  'shadow-softness'?: string;
  'environment-image'?: string;
  'camera-controls'?: '';
  'auto-rotate'?: '';
  'disable-zoom'?: '';
  'disable-pan'?: '';
  'disable-tap'?: '';
  'auto-rotate-delay'?: string;
  'rotation-per-second'?: string;
  'interaction-prompt'?: 'auto' | 'none';
  'touch-action'?: 'pan-y' | 'pan-x' | 'none';
  'camera-orbit'?: string;
  'min-camera-orbit'?: string;
  'max-camera-orbit'?: string;
  'field-of-view'?: string;
  'min-field-of-view'?: string;
  'max-field-of-view'?: string;
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': ModelViewerAttributes;
    }
  }
}
