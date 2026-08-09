export type ResponseState = 'campaign' | 'safe' | 'error' | 'unauthorized';

const hornIcon = '/general-use/modal-horn-icon.avif';
const checkIcon = '/general-use/modal-check-icon.avif';

export const iconSources: Record<ResponseState, string> = {
  safe: checkIcon,
  error: hornIcon,
  campaign: hornIcon,
  unauthorized: hornIcon,
};

export type VehicleResponse = {
  vin?: string;

  identifiers?: {
    vin?: string;
    variant?: string;
    katashiki?: string;
    color?: string;
    trim?: string;
    brand?: string;
    brandID?: string;
  };

  saleInformation?: {
    countryID?: string;
    countryName?: string;
    companyID?: string | null;
    companyName?: string;
    branchID?: string | null;
    branchName?: string;
    customerAccountNumber?: string | null;
    customerID?: string | null;
    invoiceDate?: string | null;
    warrantyActivationDate?: string | null;
    invoiceNumber?: string;
    broker?: string | null;
    regionID?: string | null;
  };

  paintThicknessInspections?: unknown[];

  isAuthorized?: boolean;

  sscLogId?: string;

  warranty?: {
    hasActiveWarranty?: boolean;
    warrantyStartDate?: string;
    warrantyEndDate?: string;
    activationIsRequired?: boolean;
    hasExtendedWarranty?: boolean;
    extendedWarrantyStartDate?: string | null;
    extendedWarrantyEndDate?: string | null;
    freeServiceStartDate?: string;
  };

  nextServiceDate?: string | null;

  serviceHistory?: unknown[];

  ssc?: {
    sscCode?: string;
    description?: string;
    labors?: {
      laborCode?: string;
      laborDescription?: string | null;
      allowedTime?: number | null;
    }[];
    repaired?: boolean;
    repairDate?: string | null;
    parts?: unknown[];
  }[];

  vehicleVariantInfo?: {
    modelCode?: string;
    sfx?: string | null;
    modelYear?: number | null;
  };

  vehicleSpecification?: {
    modelCode?: string;
    modelYear?: number | null;
    productionDate?: string;
    modelDescription?: string | null;
    variantDescription?: string | null;
    class?: string | null;
    bodyType?: string | null;
    engine?: string | null;
    cylinders?: number | null;
    lightHeavyType?: string | null;
    doors?: number | null;
    fuel?: string | null;
    transmission?: string | null;
    side?: string | null;
    engineType?: string | null;
    tankCap?: number | null;
    style?: string | null;
    fuelLiter?: number | null;
    exteriorColor?: string;
    interiorColor?: string;
  };

  serviceItems?: {
    group?: string | null;
    showDocumentUploader?: boolean;
    warnings?: {
      key?: string;
      title?: string;
      imageUrl?: string;
      bodyContent?: string;
      confirmationText?: string | null;
    }[];
    printUrl?: string;
    documentUploaderIsRequired?: boolean;
    name?: string;
    description?: string;
    title?: string;
    image?: string | null;
    type?: string;
    typeEnum?: string;
    activatedAt?: string;
    expiresAt?: string;
    status?: string;
    statusEnum?: string;
    campaignID?: number;
    campaignUniqueReference?: string;
    packageCode?: string;
    cost?: number;
    claimDate?: string | null;
    modelCostID?: number;
    serviceItemID?: string;
    paidServiceInvoiceLineID?: string | null;
    companyName?: string | null;
    invoiceNumber?: string | null;
    jobNumber?: string | null;
    maximumMileage?: number;
    claimable?: boolean;
    claimingMethodEnum?: string;
    vehicleInspectionID?: string | null;
    vehicleInspectionTypeID?: string;
    signature?: string;
    signatureExpiry?: string;
  }[];

  accessories?: unknown[];

  basicModelCode?: string;
};
