'use client';

import YouTube from 'react-youtube';
import CustomImage from '@/components/general/custom-image';
import { cn } from '@/lib/utils';

type PromoSlideMediaProps = {
  isActive: boolean;
  modelWordmark: string;
  caption: string;
  posterImage: string;
  mobilePosterImage?: string;
  videoId: string | null;
};

// Every slide with a video mounts its player immediately (cued, not
// autoplaying) — active and peek slides alike — so there's never a
// poster-image-to-video swap to flick through: YouTube's own cued thumbnail
// is the preview from the very first render. Playback is handled entirely by
// YouTube's native controls (play/pause/restart/seek); only the active slide
// is interactive, peek slides stay click-through so they still navigate the
// carousel. Items without a video fall back to the poster image.
export default function PromoSlideMedia({
  isActive,
  modelWordmark,
  caption,
  posterImage,
  mobilePosterImage,
  videoId,
}: PromoSlideMediaProps) {
  if (!videoId) {
    return (
      <>
        <CustomImage
          src={posterImage}
          mobileSrc={mobilePosterImage}
          alt={modelWordmark}
          className="absolute inset-0 -z-10"
        />
        <div className="absolute inset-0 -z-10 bg-black/40" />

        <div className="absolute top-6 left-6 md:top-8 md:left-10">
          <span
            className={cn(
              'block font-bold tracking-wide whitespace-nowrap text-white uppercase transition-all duration-300',
              isActive
                ? 'text-xl md:text-3xl'
                : 'text-4xl md:text-6xl lg:text-7xl'
            )}
            dangerouslySetInnerHTML={{ __html: modelWordmark }}
          />

          {isActive && (
            <div
              className="mt-3 max-w-xs text-sm font-light text-white/90 md:max-w-sm md:text-base"
              dangerouslySetInnerHTML={{ __html: caption }}
            />
          )}
        </div>
      </>
    );
  }

  return (
    <YouTube
      videoId={videoId}
      title={modelWordmark}
      opts={{
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 0,
          controls: 1,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
      }}
      className="absolute inset-0 size-full"
      iframeClassName={cn('size-full', { 'pointer-events-none': !isActive })}
    />
  );
}
