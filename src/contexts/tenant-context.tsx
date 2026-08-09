'use client';

import { createContext, useContext, ReactNode } from 'react';
import type { TenantForms } from '@/tenants/config';

/**
 * The ADP region the current site is scoped to, sourced from `TenantConfig`
 * (`src/tenants/config.ts`) and handed to the tree by each tenant's layout.
 *
 * Both fields are optional because the main tenant spans every market and has
 * no single region — always narrow before use (`if (!regionId) return`), never
 * assert with `!`.
 */
export type TenantRegion = {
  regionId?: string;
  regionName?: string;
};

export type TenantRuntime = TenantRegion & {
  /**
   * Structure JSON per form slot, already resolved against `DEFAULT_FORMS` by
   * `getTenantForms` in the layout — so a form embed reads its URL from here
   * instead of hardcoding one and branching on the tenant.
   */
  forms: TenantForms;
};

const TenantContext = createContext<TenantRuntime | undefined>(undefined);

export function TenantProvider({
  region,
  forms,
  children,
}: {
  region: TenantRegion;
  forms: TenantForms;
  children: ReactNode;
}) {
  return (
    <TenantContext.Provider value={{ ...region, forms }}>
      {children}
    </TenantContext.Provider>
  );
}

/**
 * Client-side access to the current tenant's region and form structure URLs.
 * Server components should read `getTenantById(tenantId)` / `getTenantForms`
 * directly instead — no context needed there.
 */
export function useTenant() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
}
