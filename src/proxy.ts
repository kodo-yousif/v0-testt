import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { STATIC_PAGES } from './app/static-pages';
import { getTenantByHost, getTenantById, TENANT_IDS } from './tenants/config';
import type { TenantConfig } from './tenants/config';

const intlMiddleware = createMiddleware(routing);
const CLIENT_HOST_COOKIE = 'client-host';

function attachHostCookie(response: NextResponse, host: string) {
  response.cookies.set(CLIENT_HOST_COOKIE, host, {
    path: '/',
    sameSite: 'lax',
  });

  return response;
}

/**
 * Resolves the tenant for a request: the `TENANT` env var pins the whole server
 * to one tenant (local preview and pinned deployments), otherwise the request
 * host is matched against each tenant's `domain` in the registry. Returns
 * `null` for the main domain so it falls through to next-intl routing.
 *
 * `TENANT` set to an unknown id returns `undefined`, which the caller turns into
 * a 404 — a typo shouldn't silently serve the main site.
 */
function resolveTenant(host: string): TenantConfig | undefined | null {
  if (process.env.TENANT) return getTenantById(process.env.TENANT);

  return getTenantByHost(host) ?? null;
}

function getHostForSubdomainDetection(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  );
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method;

  const host = getHostForSubdomainDetection(request);

  if (method === 'OPTIONS') {
    const response = new NextResponse(null, { status: 204 });
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', '*');
    response.headers.set('Access-Control-Max-Age', '86400');
    return attachHostCookie(response, host);
  }

  if (pathname.startsWith('/_next/static/')) {
    const response = NextResponse.next();
    response.headers.set('Access-Control-Allow-Origin', '*');
    return attachHostCookie(response, host);
  }

  // ── Subdomain / tenant detection ───────────────────────────────────
  const tenant = resolveTenant(host);

  if (tenant !== null) {
    if (!tenant) {
      // `TENANT` names a tenant that isn't in the registry → 404
      const url = request.nextUrl.clone();
      url.pathname = '/not-found';
      return attachHostCookie(NextResponse.rewrite(url), host);
    }

    // Root → redirect to default locale
    if (pathname === '/' || pathname === '') {
      const url = request.nextUrl.clone();
      url.pathname = `/${tenant.defaultLocale}`;
      return attachHostCookie(NextResponse.redirect(url), host);
    }

    // Extract the first path segment as a potential locale
    const segments = pathname.split('/').filter(Boolean);
    const pathLocale = segments[0];

    if (tenant.locales.includes(pathLocale)) {
      // Valid tenant locale → rewrite to /tenantId/locale/rest...
      const url = request.nextUrl.clone();
      url.pathname = `/${tenant.id}${pathname}`;
      const response = NextResponse.rewrite(url);
      response.headers.set('x-tenant-id', tenant.id);
      return attachHostCookie(response, host);
    }

    // No valid locale prefix → prepend default locale to the full path
    const url = request.nextUrl.clone();
    url.pathname = `/${tenant.defaultLocale}${pathname}`;
    return attachHostCookie(NextResponse.redirect(url), host);
  }

  // ── Block tenant paths on the main domain (SEO protection) ─────────
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  if (firstSegment && TENANT_IDS.includes(firstSegment)) {
    const url = request.nextUrl.clone();
    url.pathname = '/not-found';
    return attachHostCookie(NextResponse.rewrite(url), host);
  }

  for (const locale of routing.locales) {
    for (const page of STATIC_PAGES) {
      if (
        pathname === `/${locale}/${page}` ||
        pathname === `/${locale}/${page}/`
      ) {
        const url = request.nextUrl.clone();
        url.pathname = `/${page}`;
        return attachHostCookie(NextResponse.redirect(url), host);
      }
    }
  }

  // Allow static pages without locale prefix to pass through untouched
  for (const page of STATIC_PAGES) {
    if (pathname === `/${page}` || pathname.startsWith(`/${page}/`)) {
      return attachHostCookie(NextResponse.next(), host);
    }
  }

  // ── Default tenant: next-intl locale routing ───────────────────────
  return attachHostCookie(intlMiddleware(request), host);
}

export const config = {
  matcher: [
    // Next-intl routes (exclude api, _next static, _vercel, and files with extensions)
    '/((?!api|trpc|_vercel|.*\\..*).*)',
    // Include static assets for CORS/OPTIONS handling
    '/_next/static/:path*',
  ],
};
