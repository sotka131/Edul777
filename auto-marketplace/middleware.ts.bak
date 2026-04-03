import { NextRequest, NextResponse } from 'next/server';

const locales = ['en', 'ru', 'hy'];
const defaultLocale = 'en';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Check if path already has locale prefix
  const localeMatch = pathname.match(/^\/([a-z]{2})(\/.*)|\/([a-z]{2})$/);
  if (localeMatch) {
    return NextResponse.next();
  }

  // Redirect root to /en
  if (pathname === '/') {
    return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
  }

  // If no locale prefix and not API/static, redirect to default locale
  if (!locales.some((locale) => pathname.startsWith(`/${locale}`))) {
    return NextResponse.redirect(new URL(`/${defaultLocale}${pathname}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match root and all routes except:
    // - api
    // - _next/static
    // - _next/image
    // - favicon.ico
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
