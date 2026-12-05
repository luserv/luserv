# trace: sitio en español para captar clientes en Macas

Estado: aprobado (2026-12-05).

## Intención
trace es una marca de desarrollo en Macas, Ecuador. El sitio debe conseguir clientes
(instituciones y negocios locales) y aparecer en búsquedas en español. El portafolio
en inglés se conserva.

## Objetivos
- Una URL por idioma, con título, descripción y `lang` correctos desde el servidor.
- Una página por tipo de cliente.
- Contactar por WhatsApp en un toque desde el móvil.

## No objetivos
Blog, precios, panel de administración, páginas por proyecto, rediseño visual.

## Anti-objetivos
- Inventar clientes, testimonios, cifras o ejemplos de comercios.
- Perder la medición (GTM) o la verificación de Search Console.

## Enfoques
| Enfoque | A cambio | Decisión |
|---|---|---|
| A. Una sola página `/es` | rápido; una página para dos públicos | descartado |
| B. Portada y página por cliente bajo `/es`, portafolio en `/en` | más texto; `/` pasa a redirigir | **elegido** |
| C. Dejar `/` y añadir páginas bajo `/es` | no toca lo indexado; la entrada sigue en inglés | descartado |

## Rutas
| Ruta | Contenido |
|---|---|
| `/es` | portada: qué es trace, dos entradas, proyectos, contacto |
| `/es/instituciones` | sistemas web para instituciones |
| `/es/negocios` | páginas y sistemas para comercios |
| `/en` | portafolio actual en inglés |
| `/` | 302 según cookie y luego `Accept-Language`; inglés a `/en`, el resto a `/es` |

- La redirección de `/` lleva `Cache-Control: private` y `Vary: Cookie, Accept-Language`,
  y conserva los parámetros (`utm_*`).
- `/es-ES/*` y `/en-US/*` van con 308 a `/es/*` y `/en/*`. `/chiro` no cambia.
- El idioma sale de la URL. El selector pasa a ser enlaces y guarda la cookie.
  En las páginas de cliente, "EN" lleva a `/en`.

## Textos (propuesta, a revisar)
**/es**
- Título: `trace | Desarrollo web en Macas, Ecuador`
- Descripción: `Páginas y sistemas web para instituciones y negocios en Macas y Morona Santiago.`
- H1: `Apps web que dejan rastro`
- Entradas: "Para instituciones" y "Para tu negocio"

**/es/instituciones**
- Título: `Sistemas web para instituciones en Morona Santiago | trace`
- H1: `Sistemas web con historial de cada cambio`
- Ofrece: inventario y custodia de activos, sitios institucionales, reportes con evidencia.
- Prueba: sistema de activos informáticos (GPMS), sitio de la carrera de TI de la ESPOCH
  Morona Santiago, Clean Classroom Reporter. Con los datos que ya están publicados.

**/es/negocios**
- Título: `Páginas web para negocios en Macas | trace`
- H1: `Tu negocio en internet, con pedidos por WhatsApp`
- Ofrece: página informativa, catálogo con pedido por WhatsApp, sistema a medida
  (inventario, citas, cobros).
- Prueba: solo proyectos reales (Planner, Contacts, Chiro), presentados como productos propios.

## WhatsApp
- Botón flotante en las tres páginas `/es` y botón visible en la sección de contacto.
- Enlace `https://wa.me/<número>?text=<mensaje>`, con un mensaje distinto por página.
- Número en una sola constante: `593963299948`.
- Cada clic envía `whatsapp_click` (con la ruta) a `dataLayer`. Para verlo en Analytics
  hay que crear el activador y la etiqueta de evento en Tag Manager.
- No debe tapar contenido ni controles; enfocable por teclado y con etiqueta accesible.
- El formulario de correo se mantiene.

## SEO
- Título, descripción y Open Graph salen de cada ruta, no de `app.html` ni de `onMount`.
- `canonical` fijo a `https://treis.cc` (hoy sigue el dominio que sirve la página).
- `hreflang`: `/es` y `/en` entre sí, `x-default` a `/`. Las páginas de cliente, solo español.
- JSON-LD: `ProfessionalService` "trace" en Macas, Morona Santiago, EC, enlazado a la
  persona ya declarada. Sin dirección de calle.
- Sitemap con las cuatro páginas; sin `/`.

## Restricciones
SvelteKit en Cloudflare Pages; textos en `messages/*.json`; WCAG 2.1 AA; respetar
`prefers-reduced-motion`; estilo actual. `PRODUCT.md` se actualiza: el público principal
pasa a ser clientes; reclutadores quedan en `/en`.

## Verificación
`pnpm check` y `pnpm build`; en local, estado y destino de cada redirección, y título,
`lang`, `canonical` y `hreflang` de cada página; revisión visual en móvil y escritorio.

## A criterio de quien implemente
Organización de componentes y rutas, posición exacta del botón y redacción menor.
