import { NextResponse, type NextRequest } from 'next/server';
import { isLocale } from './data/site';

function preferredLocale(header: string) {
  const preferences = header.split(',').map((entry) => {
    const [tag, weight] = entry.trim().toLowerCase().split(/\s*;\s*/);
    return {
      locale: tag.split('-')[0],
      quality: weight === undefined ? 1 : Number(weight.replace(/^q=/, '')),
    };
  });

  return preferences
    .filter(({ quality }) => quality > 0 && quality <= 1)
    .sort((a, b) => b.quality - a.quality)
    .find(({ locale }) => isLocale(locale))?.locale ?? 'en';
}

export function proxy(request: NextRequest) {
  const savedLocale = request.cookies.get('portfolio-locale')?.value;
  const locale = savedLocale && isLocale(savedLocale)
    ? savedLocale
    : preferredLocale(request.headers.get('accept-language') ?? '');
  const destination = request.nextUrl.clone();
  destination.pathname = '/' + locale;
  const response = NextResponse.redirect(destination);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = { matcher: '/' };
