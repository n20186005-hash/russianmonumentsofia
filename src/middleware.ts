import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import type { NextRequest } from 'next/server';

const intlMiddleware = createMiddleware({
  ...routing,
  localePrefix: 'always',
});

const PROD_HOST = 'russianmonumentsofia.com';

// Enforce https + www on the production domain.
// Non-www -> www and http -> https are required 301/308 redirects for canonical consolidation.
// (Cloudflare can also enforce these at the edge; this middleware is a safety net.)
export default function middleware(request: NextRequest) {
  const { nextUrl } = request;
  const host = nextUrl.host.toLowerCase();
  const proto = request.headers.get('x-forwarded-proto') || 'https';

  if (host.endsWith(PROD_HOST)) {
    const isNonWww = host === PROD_HOST; // bare domain, no www prefix
    const isHttp = proto === 'http';
    if (isNonWww || isHttp) {
      const url = nextUrl.clone();
      url.protocol = 'https';
      url.host = `www.${PROD_HOST}`;
      return Response.redirect(url.toString(), 308);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
