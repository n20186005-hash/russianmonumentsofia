const productionHost = 'russianmonumentsofia.com';
const locales = new Set(['bg', 'en', 'zh']);

function preferredLocale(request) {
  const cookie = /(?:^|;\s*)NEXT_LOCALE=(bg|en|zh)(?=;|$)/.exec(request.headers.get('cookie') ?? '');
  if (cookie) return cookie[1];

  const candidates = (request.headers.get('accept-language') ?? '').split(',').map(value => {
    const [tag, weight] = value.trim().toLowerCase().split(';q=');
    return { locale: tag.split('-')[0], weight: weight === undefined ? 1 : Number(weight) };
  });
  candidates.sort((a, b) => b.weight - a.weight);
  return candidates.find(({ locale, weight }) => weight > 0 && locales.has(locale))?.locale ?? 'bg';
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === productionHost || (url.hostname === `www.${productionHost}` && url.protocol === 'http:')) {
      url.hostname = `www.${productionHost}`;
      url.protocol = 'https:';
      return Response.redirect(url, 308);
    }

    const segment = url.pathname.split('/')[1];
    const asset = segment.startsWith('_') || segment === 'api' || url.pathname.includes('.');
    if (url.pathname === '/' || (!asset && !locales.has(segment))) {
      url.pathname = `/${preferredLocale(request)}${url.pathname === '/' ? '' : url.pathname}`;
      return new Response(null, {
        status: 307,
        headers: { Location: url.toString(), Vary: 'Accept-Language, Cookie', 'Cache-Control': 'private, no-store' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
