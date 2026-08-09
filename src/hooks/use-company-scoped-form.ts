'use client';

import { useEffect, useState } from 'react';

/**
 * A form structure JSON as the ADP form engine consumes it. The engine accepts
 * either a `structure-url` to fetch or a `structure` object outright, and the
 * object wins — which is what lets a page hand it a patched copy.
 */
export type FormStructure = Record<string, unknown>;

const BRANCH_API_KEY = 'branchApi';

/**
 * Appends `companyId` to every dealer-dropdown endpoint in the structure, so a
 * form opened from one dealer's page only offers that dealer's branches. The
 * structure JSONs are per-tenant and already carry `regionId`; the company is
 * only known at request time, so it is patched in rather than authored.
 */
export function scopeBranchApiToCompany<T>(structure: T, companyId: string): T {
  if (Array.isArray(structure)) {
    return structure.map(item => scopeBranchApiToCompany(item, companyId)) as T;
  }

  if (!structure || typeof structure !== 'object') return structure;

  const entries = Object.entries(structure as Record<string, unknown>).map(
    ([key, value]) => {
      if (key === BRANCH_API_KEY && typeof value === 'string') {
        const separator = value.includes('?') ? '&' : '?';
        return [key, `${value}${separator}companyId=${companyId}`];
      }

      return [key, scopeBranchApiToCompany(value, companyId)];
    }
  );

  return Object.fromEntries(entries) as T;
}

/**
 * Fetches a form structure and scopes its dealer dropdown to one company.
 *
 * `isLoading` is only ever true when a company was given: without one there is
 * nothing to patch and the caller just uses `structure-url`. A failed fetch
 * settles with no structure, so the form still opens — unscoped rather than
 * not at all.
 */
export function useCompanyScopedForm(structureUrl: string, companyId?: string) {
  const [structure, setStructure] = useState<FormStructure>();
  const [isLoading, setIsLoading] = useState(!!companyId && !!structureUrl);

  useEffect(() => {
    if (!companyId || !structureUrl) {
      setStructure(undefined);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);

    (async () => {
      try {
        const res = await fetch(structureUrl, { signal: controller.signal });
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);

        const scoped = scopeBranchApiToCompany(await res.json(), companyId);

        if (!controller.signal.aborted) {
          setStructure(scoped);
          setIsLoading(false);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Could not scope the form to the company', error);
          setStructure(undefined);
          setIsLoading(false);
        }
      }
    })();

    return () => controller.abort();
  }, [structureUrl, companyId]);

  return { structure, isLoading };
}
