'use client';

import { createContext, useContext, ReactNode } from 'react';

export type EnvConfig = {
  storageBaseUrl: string;
  cachedStorageBaseUrl: string;
  cmsVehicleFunctionsBaseUrl: string;
  unauthorizedSscLookupBaseUrl: string;
  sscRecaptchaSiteKey: string;
};

const EnvContext = createContext<EnvConfig | undefined>(undefined);

export function EnvProvider({
  config,
  children,
}: {
  config: EnvConfig;
  children: ReactNode;
}) {
  return <EnvContext.Provider value={config}>{children}</EnvContext.Provider>;
}

export function useEnv() {
  const context = useContext(EnvContext);
  if (context === undefined) {
    throw new Error('useEnv must be used within an EnvProvider');
  }
  return context;
}
