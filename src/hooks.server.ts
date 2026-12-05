import { redirect, type Handle } from '@sveltejs/kit';
import { detectLocale } from '$lib/i18n/locales';
import { legacyTarget, localeFromPath, rootTarget } from '$lib/i18n/routing';

export const handle: Handle = async ({ event, resolve }) => {
  const { pathname, search } = event.url;
  const cookieHeader = event.request.headers.get('cookie');
  const acceptLanguage = event.request.headers.get('accept-language');

  // Legacy locale-prefixed URLs (e.g. /es-ES).
  const legacy = legacyTarget(pathname);
  if (legacy) {
    event.cookies.set('locale', pathname.split('/')[1], {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: false
    });
    redirect(308, `${legacy}${search}`);
  }

  // `/` has no page of its own. Temporary and private: the target depends on the visitor.
  if (pathname === '/') {
    return new Response(null, {
      status: 302,
      headers: {
        location: `${rootTarget(cookieHeader, acceptLanguage)}${search}`,
        'cache-control': 'private, no-store',
        vary: 'Cookie, Accept-Language'
      }
    });
  }

  const locale = localeFromPath(pathname) ?? detectLocale(cookieHeader, acceptLanguage);
  event.locals.locale = locale;

  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('%lang%', locale.split('-')[0])
  });
};
