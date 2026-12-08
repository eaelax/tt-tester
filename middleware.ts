// File: middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import {
  DEFAULT_LANGUAGE,
  extractLangFromPathname,
  localizeHref,
  stripLangPrefix,
} from '@/lib/i18n/types';
import { API_SECURITY_HEADERS, getPageSecurityHeaders } from '@/lib/security';
import {
  CANONICAL_PATH_REDIRECTS,
  INTERNAL_ROUTE_REWRITES,
} from '@/lib/seo/registry';

const BYPASS_PREFIXES = ['/_next', '/assets', '/sitemaps'];

const STATIC_ASSET_EXTENSION_REGEX =
  /\.(?:png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|map|txt|xml|json|woff2?|ttf|eot|otf|mp4|webm|mp3|wav|pdf)$/i;

const VALID_TIKTOK_HANDLE_REGEX = /^[a-z0-9._]{1,32}$/;

function applyHeaders(
  response: NextResponse,
  headersMap: Record<string, string>
): NextResponse {
  Object.entries(headersMap).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}

function normalizeDynamicEntityPath(unprefixedPath: string): string {
  const categoryMatch = unprefixedPath.match(/^\/category\/([^/]+)$/);
  if (categoryMatch?.[1]) {
    try {
      const decodedSlug = decodeURIComponent(categoryMatch[1]).trim().toLowerCase();
      if (decodedSlug) {
        return `/category/${encodeURIComponent(decodedSlug)}`;
      }
    } catch {
      return unprefixedPath;
    }
  }

  const profileMatch = unprefixedPath.match(/^\/profile\/([^/]+)$/);
  if (profileMatch?.[1]) {
    try {
      const normalizedHandle = decodeURIComponent(profileMatch[1])
        .replace(/^@+/, '')
        .trim()
        .toLowerCase();
      if (
        normalizedHandle &&
        normalizedHandle !== '.' &&
        normalizedHandle !== '..' &&
        !normalizedHandle.includes('..') &&
        VALID_TIKTOK_HANDLE_REGEX.test(normalizedHandle)
      ) {
        return `/profile/${normalizedHandle}`;
      }
    } catch {
      return unprefixedPath;
    }
  }

  return unprefixedPath;
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isProd = process.env.NODE_ENV === 'production';
  const pageSecurityHeaders = getPageSecurityHeaders(isProd);

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    const response = NextResponse.next();
    return applyHeaders(response, API_SECURITY_HEADERS);
  }

  const isProfilePath =
    pathname === '/profile' ||
    pathname.startsWith('/profile/') ||
    /^\/[a-z]{2}\/profile(?:\/|$)/i.test(pathname);

  if (
    !isProfilePath &&
    (BYPASS_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    ) ||
      pathname === '/favicon.ico' ||
      pathname === '/icon.png' ||
      pathname === '/robots.txt' ||
      pathname === '/sitemap.xml' ||
      STATIC_ASSET_EXTENSION_REGEX.test(pathname))
  ) {
    return NextResponse.next();
  }

  // Collapse index.html, trailing slashes, uppercase locale prefixes,
  // default /en prefix, canonical aliases, and entity handle casing in one hop.
  let workingPath = pathname.replace(/\/{2,}/g, '/');
  if (/^(\/[a-z]{2})?\/index\.html$/i.test(workingPath)) {
    workingPath = workingPath.replace(/\/index\.html$/i, '') || '/';
  }
  if (workingPath.length > 1 && workingPath.endsWith('/')) {
    workingPath = workingPath.replace(/\/+$/, '') || '/';
  }

  const detectedLang = extractLangFromPathname(workingPath);
  const activeLang = detectedLang ?? DEFAULT_LANGUAGE;
  const unprefixedRaw = detectedLang
    ? stripLangPrefix(workingPath)
    : workingPath;
  const normalizedUnprefixed =
    unprefixedRaw === '/' ? '/' : unprefixedRaw.replace(/\/+$/, '') || '/';

  if (
    normalizedUnprefixed === '/admintiktok' ||
    normalizedUnprefixed.startsWith('/admintiktok/')
  ) {
    if (workingPath !== pathname) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = normalizedUnprefixed;
      return NextResponse.redirect(redirectUrl, 301);
    }

    if (detectedLang) {
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = normalizedUnprefixed;
      const response = NextResponse.rewrite(rewriteUrl);
      applyHeaders(response, pageSecurityHeaders);
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
      response.headers.set('Cache-Control', 'no-store');
      return response;
    }

    const response = NextResponse.next();
    applyHeaders(response, pageSecurityHeaders);
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    response.headers.set('Cache-Control', 'no-store');
    return response;
  }

  const aliasedPath =
    CANONICAL_PATH_REDIRECTS[normalizedUnprefixed] ?? normalizedUnprefixed;
  const canonicalUnprefixed = normalizeDynamicEntityPath(aliasedPath);
  const targetPathname = localizeHref(canonicalUnprefixed, activeLang);

  if (targetPathname !== pathname) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = targetPathname;
    return NextResponse.redirect(redirectUrl, 301);
  }

  const internalTarget =
    INTERNAL_ROUTE_REWRITES[canonicalUnprefixed] ?? canonicalUnprefixed;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-tpv-lang', activeLang);
  requestHeaders.set('x-tpv-pathname', canonicalUnprefixed);

  const response =
    detectedLang || internalTarget !== pathname
      ? NextResponse.rewrite(
          (() => {
            const rewriteUrl = request.nextUrl.clone();
            rewriteUrl.pathname = internalTarget;
            return rewriteUrl;
          })(),
          { request: { headers: requestHeaders } }
        )
      : NextResponse.next({
          request: { headers: requestHeaders },
        });

  applyHeaders(response, pageSecurityHeaders);

  if (search && search.length > 1) {
    response.headers.set('X-Robots-Tag', 'noindex, follow');
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|assets|sitemaps|favicon\\.ico|icon\\.png|robots\\.txt|sitemap\\.xml).*)',
  ],
};