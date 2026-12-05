# trace en español para clientes: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio en español con una página por tipo de cliente y contacto por WhatsApp, con el portafolio en inglés en `/en`.

**Architecture:** El idioma sale del primer segmento de la URL. La lógica de rutas y de WhatsApp vive en módulos puros probados con `node --test`; las redirecciones, en `hooks.server.ts`. Las dos páginas de cliente comparten un componente alimentado por `messages/es-ES.json`.

**Tech Stack:** SvelteKit 2, Svelte 5, Cloudflare Pages, Node 22 (`--experimental-strip-types`).

**Spec:** `docs/superpowers/specs/2026-12-05-trace-es-clientes-design.md`

## Global Constraints

- WhatsApp: `593963299948`, en una sola constante.
- `canonical` y URLs absolutas sobre `https://treis.cc`.
- No inventar clientes, testimonios, cifras, precios ni dirección de calle.
- Conservar GTM `GTM-WJRHX2C5` y la meta `google-site-verification`.
- Textos en `messages/*.json`; WCAG 2.1 AA; respetar `prefers-reduced-motion`; sin dependencias nuevas.
- Trabajar en la rama `feat/es-clientes`. `main` se despliega: no fusionar ni hacer push sin permiso.
- Commits sin `Co-Authored-By` ni otra atribución a Claude.

## Review Focus

- Visitante sin `Accept-Language` ni cookie (Googlebot) en `/`: va a `/es`.
- `Accept-Language: fr-FR,en;q=0.5` o con `q` desordenados: gana el idioma es/en de mayor `q`.
- Cookie con valor basura (`locale=xx`): se ignora y se usa la cabecera.
- Cambiar de idioma con el selector: textos y `lang` cambian por completo (carga completa).
- Móvil de 360 px: el botón flotante no tapa el botón de enviar ni el pie.

---

### Task 1: Lógica de rutas por idioma

**Files:** Create `src/lib/i18n/routing.ts`, `tests/routing.test.ts`. Modify `package.json` (script `"test": "node --experimental-strip-types --test tests/*.test.ts"`).

**Interfaces — Produces** (módulo sin imports):
- `localeFromPath(pathname: string): 'es-ES' | 'en-US' | null`
- `rootTarget(cookieHeader: string | null, acceptLanguage: string | null): '/es' | '/en'`
- `legacyTarget(pathname: string): string | null`

- [ ] **Step 1: Rama y prueba que falla.** `git switch -c feat/es-clientes`

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localeFromPath, rootTarget, legacyTarget } from '../src/lib/i18n/routing.ts';

test('localeFromPath', () => {
  assert.equal(localeFromPath('/es'), 'es-ES');
  assert.equal(localeFromPath('/es/negocios'), 'es-ES');
  assert.equal(localeFromPath('/en'), 'en-US');
  assert.equal(localeFromPath('/estado'), null);
  assert.equal(localeFromPath('/'), null);
});

test('rootTarget', () => {
  assert.equal(rootTarget(null, null), '/es');
  assert.equal(rootTarget(null, 'en-US,en;q=0.9'), '/en');
  assert.equal(rootTarget(null, 'es-EC,es;q=0.9,en;q=0.8'), '/es');
  assert.equal(rootTarget(null, 'fr-FR,en;q=0.5'), '/en');
  assert.equal(rootTarget(null, 'en;q=0.3,es;q=0.9'), '/es');
  assert.equal(rootTarget(null, 'fr-FR'), '/es');
  assert.equal(rootTarget('a=1; locale=en-US', 'es'), '/en');
  assert.equal(rootTarget('locale=xx', 'en'), '/en');
});

test('legacyTarget', () => {
  assert.equal(legacyTarget('/es-ES'), '/es');
  assert.equal(legacyTarget('/en-US/algo'), '/en/algo');
  assert.equal(legacyTarget('/es'), null);
});
```

- [ ] **Step 2:** `pnpm test` → FAIL (módulo inexistente).
- [ ] **Step 3:** Implementar las tres funciones. `rootTarget`: cookie válida (`es-ES`/`en-US`), luego el idioma `es`/`en` de mayor `q`, y si no hay, `/es`.
- [ ] **Step 4:** `pnpm test` → PASS.
- [ ] **Step 5:** Commit `feat: add language routing helpers` (incluye spec y plan de `docs/`).

### Task 2: Rutas, redirecciones y metadatos

**Files:**
- Create: `src/lib/components/Seo.svelte`, `src/lib/Portfolio.svelte`, `src/routes/en/+page.svelte`, `src/routes/es/+page.svelte`, `scripts/verify-routes.mjs`
- Delete: `src/routes/+page.svelte`
- Modify: `src/hooks.server.ts`, `src/routes/+layout.server.ts`, `src/routes/+layout.svelte`, `src/app.html`, `src/lib/components/NavBar.svelte`, `messages/en-US.json`, `messages/es-ES.json`

**Interfaces:**
- Consumes: Task 1.
- Produces: `Seo` con props `{ title: string; description: string; path: string; alternates?: boolean }`. `NavBar` con prop opcional `links: { href: string; label: string }[]` (por defecto, las actuales). `Portfolio` agrupa las secciones actuales de `+page.svelte`.

- [ ] **Step 1: Verificación que falla.** `scripts/verify-routes.mjs` recibe la URL base, usa `fetch` con `redirect: 'manual'` y `node:assert`:
  - `/` sin cabeceras → 302, `location` `/es`, `cache-control` contiene `private`, `vary` contiene `Cookie` y `Accept-Language`.
  - `/?utm_source=x` con `Accept-Language: en` → 302 a `/en?utm_source=x`.
  - `/es-ES` → 308 a `/es`; `/en-US` → 308 a `/en`.
  - `/es` → 200, `<html lang="es"`, un solo `<title>`: `trace | Desarrollo web en Macas, Ecuador`, canonical `https://treis.cc/es`, `hreflang` `es`, `en`, `x-default` (`https://treis.cc/`).
  - `/en` con `Accept-Language: es` → 200, `<html lang="en"`, título `trace | Web Application Developer by Vidal`, canonical `https://treis.cc/en`.
  - `/es` y `/en` contienen `GTM-WJRHX2C5` y `google-site-verification`.
- [ ] **Step 2:** `pnpm build && pnpm preview --port 4719 --strictPort` en segundo plano; `node scripts/verify-routes.mjs http://localhost:4719` → FAIL en `/`.
- [ ] **Step 3: Implementar.**
  - `hooks.server.ts`: `legacyTarget` → 308 (conserva query y cookie); `/` → `new Response` 302 con las cabeceras de arriba; `locals.locale = localeFromPath(path) ?? detectLocale(...)`.
  - `+layout.server.ts` no cambia de contrato. Quitar canonical y `og:url` del layout.
  - `app.html`: quitar `<title>`, description, keywords, canonical, `og:url`, `og:title`, `og:description`, `twitter:title`, `twitter:description`. `Seo` los emite.
  - Quitar el `document.title` de `onMount`.
  - Selector de idioma: enlaces a `/es` y `/en` con `data-sveltekit-reload`, `aria-current` en el activo, que guardan la cookie con `setLocale` al pulsar. Logo enlaza a `/es` o `/en` fuera de la portada.
  - `/es` usa por ahora `Portfolio`; la Task 3 la reemplaza.
  - Descripción de `/es`: `Páginas y sistemas web para instituciones y negocios en Macas y Morona Santiago.` La de `/en` es la actual de `app.html`.
- [ ] **Step 4:** Repetir Step 2 → PASS. `pnpm check` sin errores nuevos.
- [ ] **Step 5:** Commit `feat: serve each language on its own URL`.

### Task 3: Páginas para clientes

**Files:** Create `src/lib/sections/ClientEntries.svelte`, `src/lib/sections/ServicePage.svelte`, `src/routes/es/instituciones/+page.svelte`, `src/routes/es/negocios/+page.svelte`. Modify `src/routes/es/+page.svelte`, `messages/es-ES.json` (clave `clients`), `messages/en-US.json` (misma forma no requerida), `scripts/verify-routes.mjs`.

**Interfaces:** Consumes `Seo`, `NavBar`. Produces `ServicePage` con prop `kind: 'instituciones' | 'negocios'`; lee `clients.<kind>` = `{ title, description, h1, intro, services: {title, desc}[], proofTitle, proof: {name, desc, href}[] }`.

Copia fija:

| | `/es` | `instituciones` | `negocios` |
|---|---|---|---|
| title | (Task 2) | `Sistemas web para instituciones en Morona Santiago \| trace` | `Páginas web para negocios en Macas \| trace` |
| h1 | `Apps web que dejan rastro` | `Sistemas web con historial de cada cambio` | `Tu negocio en internet, con pedidos por WhatsApp` |
| servicios | entradas `Para instituciones`, `Para tu negocio` | inventario y custodia de activos; sitios institucionales; reportes con evidencia | página informativa; catálogo con pedido por WhatsApp; sistema a medida (inventario, citas, cobros) |
| pruebas | `ShowcaseSection` | GPMS, ESPOCH (tims), Clean Classroom Reporter | Planner, Contacts, Chiro, como productos propios |

Las descripciones y URLs de las pruebas se toman de `experience.cards` y `src/lib/constants`; no se añaden hechos.

- [ ] **Step 1:** Añadir a `verify-routes.mjs`: `/es`, `/es/instituciones`, `/es/negocios` → 200 con el título y `<h1` de la tabla; `/es` enlaza a ambas; las de cliente no tienen `hreflang`; sus canonical son `https://treis.cc/es/...`.
- [ ] **Step 2:** Ejecutar → FAIL (404).
- [ ] **Step 3:** Implementar con las clases y tokens de `globals.css`. `/es` = NavBar, encabezado, `ClientEntries`, `ShowcaseSection`, `Contact`, `Footer`. Las de cliente = NavBar, encabezado, servicios, pruebas, `Contact`, `Footer`. NavBar en `/es*` con enlaces `/es/instituciones`, `/es/negocios`, `#contact`.
- [ ] **Step 4:** Verificación → PASS; `pnpm check`.
- [ ] **Step 5:** Commit `feat: add Spanish client pages`.

### Task 4: WhatsApp

**Files:** Create `src/lib/whatsapp.ts`, `src/lib/components/WhatsAppButton.svelte`, `tests/whatsapp.test.ts`. Modify `src/lib/sections/Contact.svelte`, las tres páginas `/es`, `messages/es-ES.json`, `scripts/verify-routes.mjs`.

**Interfaces — Produces:** `WHATSAPP_NUMBER = '593963299948'`; `whatsappUrl(message: string): string`; `WhatsAppButton` props `{ message: string; variant: 'floating' | 'inline' }`; `Contact` prop opcional `whatsappMessage?: string`.

Mensajes: `/es` `Hola, vi treis.cc y quiero información sobre sus servicios.` · instituciones `Hola, vi treis.cc y quiero información sobre sistemas para mi institución.` · negocios `Hola, vi treis.cc y quiero una página web para mi negocio.`

- [ ] **Step 1:**

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { whatsappUrl } from '../src/lib/whatsapp.ts';

test('whatsappUrl', () => {
  assert.equal(whatsappUrl('Hola, ¿qué tal? & más'),
    'https://wa.me/593963299948?text=' + encodeURIComponent('Hola, ¿qué tal? & más'));
});
```

  En `verify-routes.mjs`: las tres páginas `/es` contienen `wa.me/593963299948`; `/en` no.
- [ ] **Step 2:** `pnpm test` → FAIL.
- [ ] **Step 3:** Implementar. El botón es un `<a target="_blank" rel="noopener noreferrer">` con `aria-label="Escribir por WhatsApp"`, icono `siWhatsapp` de `simple-icons`, mínimo 48 px, foco visible. Al pulsar: `window.dataLayer?.push({ event: 'whatsapp_click', page_path: location.pathname })`. La variante flotante deja espacio inferior suficiente en el pie.
- [ ] **Step 4:** `pnpm test`, verificación y `pnpm check` → PASS.
- [ ] **Step 5:** Commit `feat: add WhatsApp contact button`.

### Task 5: SEO y documentación

**Files:** Modify `src/app.html` (JSON-LD), `static/sitemap.xml`, `PRODUCT.md`, `scripts/verify-routes.mjs`.

- [ ] **Step 1:** Verificación: el JSON-LD se parsea y tiene un nodo `ProfessionalService` con `@id` `https://treis.cc/#business`, `name` `trace`, `url` `https://treis.cc/es`, `telephone` `+593963299948`, `addressLocality` `Macas`, `addressRegion` `Morona Santiago`, `addressCountry` `EC`, sin `streetAddress`, `founder` → `#person`. `/sitemap.xml` lista exactamente `/es`, `/es/instituciones`, `/es/negocios`, `/en`.
- [ ] **Step 2:** Ejecutar → FAIL.
- [ ] **Step 3:** Implementar. `PRODUCT.md`: público principal, clientes (instituciones y negocios en Macas); reclutadores en `/en`.
- [ ] **Step 4:** `pnpm test`, `pnpm check`, `pnpm build`, verificación completa → PASS. Capturas de las cuatro páginas a 360 px y 1440 px y revisarlas (Review Focus).
- [ ] **Step 5:** Commit `feat: describe trace as a local business and update sitemap`.

## Después de publicar (manual)

Enviar de nuevo el sitemap en Search Console, pedir indexación de las cuatro URLs y crear en Tag Manager el activador de evento `whatsapp_click` con su etiqueta GA4.
