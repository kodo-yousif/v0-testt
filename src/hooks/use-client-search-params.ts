'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/**
 * Prerender-safe replacement for `useSearchParams()` for site chrome.
 *
 * `useSearchParams()` opts the whole page out of static generation (CSR
 * bailout) unless wrapped in Suspense — which would drop the subtree from the
 * static HTML. This hook keeps the markup fully prerendered: it returns empty
 * params on the server/first paint and the real query after hydration.
 *
 * Not for query-driven page content (use real `useSearchParams` there) — the
 * value only refreshes on pathname change, popstate, or mount.
 */
export default function useClientSearchParams(): URLSearchParams {
  const pathname = usePathname();
  const [params, setParams] = useState(() => new URLSearchParams());

  useEffect(() => {
    const read = () => setParams(new URLSearchParams(window.location.search));
    read();

    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, [pathname]);

  return params;
}
