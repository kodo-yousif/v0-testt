import { notFound } from 'next/navigation';

// Unmatched URLs only render the ROOT app/not-found.tsx (bare, unbranded).
// This catch-all routes them through notFound() instead, so the localized
// [locale]/not-found.tsx renders inside the locale layout — the pattern
// next-intl documents and the tenant trees ([...rest]) already use.
export default function CatchAll() {
  notFound();
}
