import SectionHeading from '@/components/general/section-heading';
import CustomImage from '@/components/general/custom-image';
import DealerLocationBody from './components/dealer-location-body';
import type { DealerMapBranch } from './components/single-dealer-leaflet-map';
import { DealerDetail } from './components/dealer-details-panel';
import { SectionBaseProps } from '@/types/section';

/**
 * A branch as the page supplies it. The section owns everything that is the
 * same for all of them — the flag, the directions label — and builds each
 * branch's own directions link from its coordinates. A branch Identity has no
 * coordinates for still reaches the panel; it just gets no pin.
 */
export type DealerLocationBranch = Omit<
  DealerMapBranch,
  | 'directionsUrl'
  | 'directionsText'
  | 'flag'
  | 'flagAlt'
  | 'latitude'
  | 'longitude'
> & {
  latitude?: number;
  longitude?: number;
  /** The panel's rows while this branch is the active one. */
  details: DealerDetail[];
  /**
   * Address Google is asked to search for when the branch carries no
   * coordinates — without it the directions button would point nowhere.
   */
  directionsQuery?: string;
};

export type DealerLocationProps = SectionBaseProps & {
  /** Section heading — the dealer name. */
  title: string;
  /** Intro paragraph under the heading (HTML). */
  description: string;
  /**
   * Every branch of this dealer, head office first: the map frames them all and
   * opens the head office's card, and the panel follows whichever card opens.
   */
  branches: DealerLocationBranch[];
  /** Blob-hosted `general-use` flag, e.g. "/general-use/taj-flag.avif". */
  flag: string;
  flagAlt: string;
  /** Head-office photo — standing in for the map below `lg`. */
  image: string;
  imageAlt: string;
  /** Zoom used when the dealer has a single branch; ignored when it has more. */
  zoom: number;
  /** Label of the directions button — the link itself is built per branch. */
  directionsText: string;
};

/** Google Maps directions to a branch, so the button can never drift off the pin. */
const directionsTo = (latitude: number, longitude: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

const searchFor = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const hasCoordinates = (
  branch: DealerLocationBranch
): branch is DealerLocationBranch & { latitude: number; longitude: number } =>
  branch.latitude !== undefined && branch.longitude !== undefined;

const directionsFor = (branch: DealerLocationBranch) => {
  if (hasCoordinates(branch))
    return directionsTo(branch.latitude, branch.longitude);

  return branch.directionsQuery ? searchFor(branch.directionsQuery) : '';
};

/**
 * One dealer on a map, next to its contact card. Unlike the country-wide
 * `DealersMap`, this is scoped to a single company: every branch it owns gets a
 * pin, the map frames all of them, and the panel beside it carries the details
 * of whichever branch is showing its card. Below `lg` the map is dropped for
 * the dealership photo, and the directions button is what takes over from it.
 */
export default function DealerLocation({
  id,
  title,
  description,
  branches,
  flag,
  flagAlt,
  image,
  imageAlt,
  zoom,
  directionsText,
}: DealerLocationProps) {
  const panelBranches = branches.map(branch => ({
    id: branch.id,
    name: branch.name,
    city: branch.city,
    details: branch.details,
    directionsUrl: directionsFor(branch),
  }));

  const mapBranches: DealerMapBranch[] = branches
    .filter(hasCoordinates)
    .map(branch => ({
      id: branch.id,
      name: branch.name,
      city: branch.city,
      description: branch.description,
      image: branch.image,
      imageAlt: branch.imageAlt,
      latitude: branch.latitude,
      longitude: branch.longitude,
      flag,
      flagAlt,
      directionsText,
      directionsUrl: directionsTo(branch.latitude, branch.longitude),
    }));

  return (
    <section id={id} className="container">
      <SectionHeading title={title} description={description} />

      <div className="standard-padding grid grid-cols-1 gap-[18px] lg:grid-cols-[60fr_40fr] lg:gap-15">
        <CustomImage
          src={image}
          alt={imageAlt}
          className="aspect-16/10 w-full lg:hidden"
        />

        <DealerLocationBody
          branches={panelBranches}
          mapBranches={mapBranches}
          zoom={zoom}
          flag={flag}
          flagAlt={flagAlt}
          directionsText={directionsText}
        />
      </div>
    </section>
  );
}
