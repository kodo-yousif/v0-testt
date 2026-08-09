// ---------- Shared / Reusable Types ----------

export interface FeatureBlock {
  title: string;
  description: string;
  image: PhotoObject[];
}

export interface SectionFeatures {
  title: string | null;
  description: string | null;
  features: FeatureBlock[];
}

export interface VehicleModel {
  id: string;
  code: string;
  name: string;
  category?: string;
  displayOrder?: number;
  displayName: string;
  description: string;
  headline: string;
  tagline: string;
  isNew: boolean;

  categoryDisplayOrder?: number;
  CategoryDisplayOrder?: number;

  additionalImages?: PhotoObject[];

  interior: SectionFeatures;

  tajikistanPriceDescription?: string;
  turkmenistanPriceDescription?: string;
  uzbekistanPriceDescription?: string;

  icon: PhotoObject[];
  image: PhotoObject[];
  heroImage: PhotoObject[];

  features: FeatureBlock[];
}

export type KatashikiVariant = {
  id: string;
  modelID: string;
  katashikiID: number;

  sfx: string;
  variantCode: string;

  class: string;
  bodyType: string;

  engine: string;
  cylinders: string;
  lightHeavyType: string | null;

  doors: string;
  fuel: string;
  transmission: string;

  side: string | null;
  engineType: string;
  tankCap: string;
  style: string | null;

  displayName: string;
  headline: string;
  tagline: string;
  description: string;

  // NEW:
  showcaseImages: PhotoObject[];
  documents: unknown[];

  isAvailableForTestDrive: boolean;
  isNew: boolean;
};

/**
 * Legacy CMS record shape, still used where components accept an object with
 * `Image`/`MobileImage`/`Icon` photo arrays (CustomImage, preload-images, …).
 */
export type StaticSectionProps = {
  id: string;
  ID: string;
  Order?: number;
  Title?: string;
  Footer?: string;
  Type?: string;
  Subtitle?: string;
  ParentTab?: number;
  Icon?: PhotoObject[];
  Image?: PhotoObject[];
  Description?: string;
  UniqueReference?: string;
  MobileImage?: PhotoObject[];
  removeBottomSpace?: boolean;
  ParentGroup?: null | number;
  SectionItems?: StaticSectionProps[];
  Groups?: { Label: string; Title: string; ParentTab?: number }[];
};

/**
 * Identity's tagged contact rows. The tags are routing labels for internal
 * notifications ("SSC Result Notification", "Ticket Notifications: SSC"), so
 * these are staff addresses — never render them as a branch's public contact.
 * The public one is the scalar `Phone` / `Email`.
 */
export type TaggedContact = {
  Text: string;
  Tag: string | null;
};

/** A dealer/supplier company — `/website/company` on the Identity API. */
export type Company = {
  ID: string;
  Name: string;
  IntegrationId: string | null;
  LegalName: string | null;
  ShortCode: string | null;
  Phone: string | null;
  Email: string | null;
  /** Free text, and often just a city ("Dushanbe") — not a formatted address. */
  Address: string | null;
  CompanyType:
    | 'RetailerOrDealer'
    | 'SupplierOrServiceProvider'
    | 'DistributorOrFranchisee';
  DisplayOrder: number | null;
};

export type CompanyBranch = {
  ID: string;
  Name: string;
  IntegrationId: string;
  Description?: string;
  DisplayOrder?: number;

  CityId: string;
  CityName: string;
  CityIntegrationId: string;

  RegionId: string;
  RegionName: string;
  RegionFlag: PhotoObject[];
  RegionIntegrationId: string;

  CountryId: string;
  CountryName: string;
  CountryFlag?: PhotoObject[];
  CountryIntegrationId: string;
  CountryDisplayOrder?: number;

  CompanyId: string;
  CompanyName: string;
  displayOrder?: number;
  CompanyWebsite?: string;
  CompanyDisplayOrder?: number;
  CompanyIntegrationId: string;

  Longitude?: string;
  Latitude?: string;
  DistanceInMeters: number | null;

  Services: unknown[];

  Departments: {
    Id: string;
    Name: string;
    IntegrationId: string;
    ItemType: string | null;
  }[];

  Brands: {
    Id: string;
    Name: string;
    IntegrationId: string;
    ItemType: string | null;
  }[];

  /** The branch's public number. `Phones` is the tagged internal list. */
  Phone: string | null;
  Phones: TaggedContact[];

  /** The branch's public address. `Emails` is the tagged internal list. */
  Email: string | null;
  Emails: TaggedContact[];

  Address: string;
  ShortPhone: string | null;

  WorkingHours: string;
  WorkingDays: string;
} & Photo;

export type Photo = {
  Photos?: PhotoObject[];
  MobilePhotos?: PhotoObject[];
};

export type PhotoObject = {
  Name: string;
  AccountName: string | null;
  ContainerName: string | null;
  Blob: string;
  Url: string;
  ContentType: string;
  Size: number;
  Width: number | null;
  Height: number | null;
};
