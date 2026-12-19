// End-to-end checks against a running build: node scripts/verify-routes.mjs <baseUrl>
import assert from 'node:assert/strict';

const base = process.argv[2];
if (!base) throw new Error('usage: node scripts/verify-routes.mjs <baseUrl>');

const get = (path, headers = {}) => fetch(base + path, { redirect: 'manual', headers });
const failures = [];
async function check(name, fn) {
  try {
    await fn();
  } catch (error) {
    failures.push(`${name}: ${error.message.split('\n').slice(0, 4).join(' ')}`);
  }
}

async function page(path, headers) {
  const res = await get(path, headers);
  assert.equal(res.status, 200, `${path} status`);
  return res.text();
}

const titles = (html) => [...html.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => m[1]);
const canonicals = (html) => [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
const hreflangs = (html) =>
  Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const alternates = { es: 'https://treis.cc/es', en: 'https://treis.cc/en', 'x-default': 'https://treis.cc/' };

await check('root without headers', async () => {
  const res = await get('/', { 'accept-language': '' });
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('location'), '/es');
  assert.match(res.headers.get('cache-control') ?? '', /private/);
  assert.match(res.headers.get('vary') ?? '', /Cookie/i);
  assert.match(res.headers.get('vary') ?? '', /Accept-Language/i);
});

await check('root keeps query', async () => {
  const res = await get('/?utm_source=x', { 'accept-language': 'en' });
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('location'), '/en?utm_source=x');
});

for (const [from, to] of [['/es-ES', '/es'], ['/en-US', '/en']]) {
  await check(`legacy ${from}`, async () => {
    const res = await get(from);
    assert.equal(res.status, 308);
    assert.equal(res.headers.get('location'), to);
  });
}

for (const [path, lang, title, header] of [
  ['/es', 'es', 'trace | Desarrollo web en Macas, Ecuador', 'en'],
  ['/en', 'en', 'trace | Web applications that leave a trace', 'es']
]) {
  await check(`page ${path}`, async () => {
    const html = await page(path, { 'accept-language': header, cookie: `locale=${header === 'en' ? 'en-US' : 'es-ES'}` });
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.deepEqual(titles(html), [title]);
    assert.deepEqual(canonicals(html), [`https://treis.cc${path}`]);
    assert.deepEqual(hreflangs(html), alternates);
    assert.match(html, /GTM-WJRHX2C5/);
    assert.match(html, /google-site-verification/);
  });
}

const spanish = [
  ['/es', 'trace | Desarrollo web en Macas, Ecuador', 'Apps web que dejan rastro'],
  ['/es/instituciones', 'Sistemas web para instituciones en Morona Santiago | trace', 'Sistemas web con historial de cada cambio'],
  ['/es/negocios', 'Páginas web para negocios en Macas | trace', 'Tu negocio en internet, con pedidos por WhatsApp']
];
for (const [path, title, h1] of spanish) {
  await check(`client page ${path}`, async () => {
    const html = await page(path);
    assert.deepEqual(titles(html), [title]);
    assert.match(html, /<html lang="es"/);
    assert.deepEqual(canonicals(html), [`https://treis.cc${path}`]);
    const headings = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => m[1].replace(/<[^>]*>/g, '').trim());
    assert.deepEqual(headings, [h1]);
    if (path === '/es') {
      assert.match(html, /href="\/es\/instituciones"/);
      assert.match(html, /href="\/es\/negocios"/);
    } else {
      assert.deepEqual(hreflangs(html), {});
    }
    assert.doesNotMatch(html, /clients\./, 'untranslated key');
  });
}

const messagesByPath = {
  '/es': 'Hola, vi treis.cc y quiero información sobre sus servicios.',
  '/es/instituciones': 'Hola, vi treis.cc y quiero información sobre sistemas para mi institución.',
  '/es/negocios': 'Hola, vi treis.cc y quiero una página web para mi negocio.'
};
for (const [path, message] of Object.entries(messagesByPath)) {
  await check(`whatsapp ${path}`, async () => {
    const html = await page(path);
    const url = `https://wa.me/593963299948?text=${encodeURIComponent(message)}`;
    assert.equal(html.split(`href="${url}"`).length - 1, 2, 'floating and inline links');
  });
}
await check('whatsapp absent on /en', async () => {
  assert.doesNotMatch(await page('/en'), /wa\.me/);
});

await check('structured data', async () => {
  const html = await page('/es');
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const business = graph.find((n) => n['@type'] === 'ProfessionalService');
  assert.ok(business, 'ProfessionalService node');
  assert.equal(business['@id'], 'https://treis.cc/#business');
  assert.equal(business.name, 'trace');
  assert.equal(business.url, 'https://treis.cc/es');
  assert.equal(business.telephone, '+593963299948');
  assert.equal(business.address.addressLocality, 'Macas');
  assert.equal(business.address.addressRegion, 'Morona Santiago');
  assert.equal(business.address.addressCountry, 'EC');
  assert.equal(business.address.streetAddress, undefined);
  assert.equal(business.founder, undefined);
  assert.equal(graph.find((n) => n['@type'] === 'Person'), undefined, 'no Person node');
  assert.equal(graph.find((n) => n['@type'] === 'WebSite').publisher['@id'], 'https://treis.cc/#business');
});

await check('sitemap', async () => {
  const res = await get('/sitemap.xml');
  assert.equal(res.status, 200);
  const locs = [...(await res.text()).matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, ['/es', '/es/instituciones', '/es/negocios', '/en'].map((p) => `https://treis.cc${p}`));
});

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('routes ok');
