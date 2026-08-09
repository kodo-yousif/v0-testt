'use client';

import { createContext, useContext, ReactNode } from 'react';
import {
  DEFAULT_CAR_MODELS,
  type CarModelsData,
} from '@/lib/cms/get-car-models';
import {
  DEFAULT_SOCIAL_MEDIAS,
  type SocialMediaData,
} from '@/lib/cms/get-social-medias';

type CMSDataContextType = {
  carModels: CarModelsData | null;
  socialMedias: SocialMediaData | null;
};

const CMSDataContext = createContext<CMSDataContextType | undefined>(undefined);

export function CMSDataProvider({
  children,
  carModels = DEFAULT_CAR_MODELS,
  socialMedias = DEFAULT_SOCIAL_MEDIAS,
}: {
  children: ReactNode;
  carModels?: CarModelsData | null;
  socialMedias?: SocialMediaData | null;
}) {
  return (
    <CMSDataContext.Provider value={{ carModels, socialMedias }}>
      {children}
    </CMSDataContext.Provider>
  );
}

export function useCMSData() {
  const context = useContext(CMSDataContext);
  if (context === undefined) {
    throw new Error('useCMSData must be used within a CMSDataProvider');
  }
  return context;
}

export function useCarModels() {
  const { carModels } = useCMSData();
  // Return default empty array if data is null or invalid
  return carModels || { models: [], groups: [] };
}

export function useSocialMedias() {
  const { socialMedias } = useCMSData();
  // Return default empty array if data is null or invalid
  return socialMedias || { 'social-links': [] };
}
