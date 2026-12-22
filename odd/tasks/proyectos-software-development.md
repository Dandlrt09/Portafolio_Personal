# Proyectos: de "datos e IA" a desarrollo de software

Feature: reposicionar la sección Proyectos. El encabezado deja de encasillar el trabajo en
datos e IA y las tres fichas destacadas pasan a contar lo que cada proyecto **es hoy**
(Datara como aplicación de escritorio local-first con releases; ANV·BAR como entrega a
cliente real pendiente de lanzamiento; AI PDF Generator con sus dos interfaces), apoyadas en
las capturas y los hechos verificados en la sesión de READMEs del 2026-12-21 (proyecto
Engram `datara-2`). Estado: **en curso** — hechos del explorador pendientes para T2-T5.

## Specs

S1. Encabezado de la sección: `"Aplicaciones de datos e IA"` → `"Desarrollo de software"`
    (es) y `"Data & AI applications"` → `"Software Development"` (en). Motivo declarado:
    "Esto permite incluir proyectos como ANV-BAR sin encasillarte exclusivamente en datos e IA."
S2. **Datara**: presentarlo como "aplicación de escritorio local-first"; actualizar la cifra
    a "más de 1.500 pruebas automatizadas"; incorporar "las nuevas capturas"; añadir "un botón
    de descarga hacia GitHub Releases".
S3. **ANV·BAR**: mantener "su identificación como proyecto para cliente real"; mostrar
    "capturas de la tienda y del panel administrativo"; conservar el estado: "entregado,
    pendiente de lanzamiento".
S4. **AI PDF Generator**: incorporar "las capturas de Streamlit y del PDF generado"; destacar
    "las interfaces CLI y web"; mantener "la explicación de la renderización determinista y las
    pruebas de paridad".
S5. Restricciones heredadas de `odd/tasks/proyectos-protagonismo.md` que esta feature **no**
    puede romper: ANV·BAR no puede afirmar que está en producción (S12); Datara no declara
    cliente ni equipo humano (S13); AI PDF Generator no declara cliente (S6, S15).
S6. Toda cifra publicada en una ficha tiene que estar respaldada por el repo del proyecto, no
    por el plan de ChatGPT. Si una cifra no se puede verificar, se publica el badge de CI o no
    se publica nada.
S7. Las fichas siguen siendo bilingües: todo texto nuevo entra en `es` y `en`.
S8. La galería **avanza sola cada 5 s**, y ese avance es cedible: se pausa con el puntero o el
    foco encima, se detiene cuando el usuario elige una miniatura y no existe si el sistema
    pide movimiento reducido. Tiene un botón de pausa visible (WCAG 2.2.2).
S9. La banda usa **proporción**, no altura fija: con 300 px sobre ~1200 de ancho la caja era 4:1
    y las capturas entraban ampliadas y recortadas. Una captura vertical se muestra completa
    (`object-contain`) declarando `portrait: true`; no puede entrar con `object-cover`.
S10. El cambio de captura tiene **animación direccional**: la que sale se corre hacia su lado y la
     que entra llega del lado contrario, con asentamiento de escala 1.02 → 1 (fade 380 ms,
     transform 520 ms). Sin transform ni transición cuando el sistema pide movimiento reducido.

## Tasks

| ID | Tarea | Spec | Ruta | Commit |
| -- | ----- | ---- | ---- | ------ |
| T1 | Cambiar el encabezado en es/en | S1 | inline | — |
| T2 | Reescribir la ficha de Datara con los hechos verificados | S2, S5, S6 | inline | — |
| T3 | Reescribir la ficha de ANV·BAR con los hechos verificados | S3, S5, S6 | inline | — |
| T4 | Reescribir la ficha de AI PDF Generator con los hechos verificados | S4, S5, S6 | inline | — |
| T5 | Incorporar las capturas nuevas a `src/assets` y a las tres fichas | S2-S4 | por definir | — |
| T6 | Botón de descarga a GitHub Releases en la ficha de Datara | S2 | por definir | — |
| T7 | Verificar es/en: lint, `verify:projects`, build y render real | S7 | inline | — |
| T8 | Escribir las 3 variaciones de capturas en `design/projects-captures/` y abrir el canvas | S2-S4 | `gentle-ai-worker` | — |
| T9 | Avance automático de la galería con pausa, botón y reduced-motion | S8 | inline | — |
| T10 | Banda con proporción 16:9 y soporte de capturas verticales | S9 | inline | — |

## Preguntas abiertas

- **Cifra de pruebas de Datara**: el plan pide "más de 1.500 pruebas automatizadas", pero en la
  sesión del 21/12 se reemplazó a propósito un conteo estático por un **badge de CI en vivo**
  en el README. Publicar un número fijo en el portafolio lo vuelve a congelar. Decisión de
  Daniel: número fijo verificado, o badge de CI.
- **Capturas nuevas**: hay que confirmar si existen ya como archivos (en los repos o donde
  Daniel las dejó) o si hay que sacarlas. Sin archivos, T5 queda bloqueada.
- **URL de Releases de Datara**: falta el tag exacto que debe abrir el botón.

## Log

L1. (2026-12-22) Pedido del usuario, verbatim:

> [Image #1] Tuvimos una sesion ayer acerca de modificar el readme de varios proyectos,
> recuerdala para hacer esta parte

  Y el plan adjunto en la imagen:
  1. Cambiar el encabezado — Actual "Aplicaciones de datos e IA" / "Data & AI Applications"
     → Propuesto "Desarrollo de software" / "Software Development". "Esto permite incluir
     proyectos como ANV-BAR sin encasillarte exclusivamente en datos e IA."
  2. Actualizar los tres proyectos principales:
     - Datara: presentarlo como aplicación de escritorio local-first · actualizar la cifra a
       más de 1.500 pruebas automatizadas · incorporar las nuevas capturas · añadir un botón
       de descarga hacia GitHub Releases.
     - ANV·BAR: mantener su identificación como proyecto para cliente real · mostrar capturas
       de la tienda y del panel administrativo · conservar el estado: entregado, pendiente de
       lanzamiento.
     - AI PDF Generator: incorporar las capturas de Streamlit y del PDF generado · destacar
       las interfaces CLI y web · mantener la explicación de la renderización determinista y
       las pruebas de paridad.

L2. (2026-12-22) Sesión recuperada de memoria: 2026-12-21, proyecto Engram `datara-2`.
Los tres repos quedaron con README de presentación en inglés, capturas, Mermaid y claims
verificados contra el código (Datara PR #90; ANV·BAR 87804b2; AI PDF Generator d9b7eb7).
Detalle por proyecto en las observaciones `datara/readme-presentation`,
`anv-bar/readme-presentation`, `ai-pdf-tool/readme-presentation`.

L3. (2026-12-22) Hechos verificados que usará el copy:
- Datara: corre como aplicación de escritorio ("un ejecutable, su propia ventana, sin Python en
  la máquina del usuario"); pytest recolecta **1591** y el front tiene ~1105 casos Vitest, pero
  el README publica "more than 1,500" + **badge de CI en vivo** a propósito; releases hasta
  **v0.2.7**; capturas originales en `OneDrive/Escritorio/Capturas de datara/` (5 archivos).
- ANV·BAR: cliente real, entregado y sin publicar; vivo en Cloudflare Workers
  `anvbarpage.danieldelosriost.workers.dev`; admin en `/#/admin`; Vitest 6 archivos / 47 asserts;
  8 capturas (incluye `product-catalog` y `admin-dashboard`).
- AI PDF Generator: CLI es la superficie primaria; Streamlit es extra opcional
  (`uv sync --extra web`); **301 tests en ~6,8 s offline**; `TEMPERATURE = 0.0` +
  `tests/test_parity.py` compara bytes CLI vs web; 6 capturas + 3 PDFs en `docs/examples/`.
- Decisión de Daniel (2026-12-22): la cifra publicada es "1.500+" (la del README), no el total
  de ~2.700 casos.
- Decisión de Daniel (2026-12-22): alinear las tres menciones a "datos e IA" que quedan fuera de
  Proyectos (bullet de Contacto + `meta description` + `og:description`/`twitter:description`).

L5. (2026-12-22) Daniel eligió la **variante 03 · Galería clickeable** en el canvas. Implementación:
- `src/components/ProjectGallery.jsx` (nuevo): banda con crossfade de 150 ms, miniaturas `<button>`
  con `aria-pressed` y `aria-label`, contador `n / total`, `motion-reduce:transition-none`, la
  primera imagen `eager` y las demás `lazy`.
- `FeaturedProjectCard.jsx`: si el proyecto declara `captures`, la banda es la galería; los caminos
  `image` y `logo` quedan como respaldo. Botón **Descargar** (`Download` de lucide) cuando el
  proyecto declara `releases`.
- `projects.js`: `captures[]` con `alt` y `label` por idioma en las tres fichas, `releases` en
  Datara apuntando a `/releases/latest` (nunca a un tag fijo).
- Capturas recomprimidas con `sharp` a 1400px de ancho: 2,4 MB → **311 KB** en 9 archivos, y
  verificado con `file` que son WebP reales (la vez pasada 4 de 8 eran PNG con extensión .webp).
- Copy nuevo anclado a hechos: Datara `1.500+ pruebas` / `1 ejecutable` / `3 capas`; ANV·BAR
  estado "entregado, pendiente de lanzamiento"; AI PDF `301 pruebas` / `0 diferencias` / `2 interfaces`.
  La cifra de ~2.700 casos totales se descartó por decisión del dueño.
- Se alinearon las menciones a "datos e IA": bullet de Contacto (`contact.help[0]`) y tres metas
  de `index.html` (`description`, `og:description`, `twitter:description`).

L6. (2026-12-22) Dos correcciones de Daniel, verbatim:

> [Image #1] ya por aca empezamos mal

> Agrega que cada x segundos cambien solas

  La primera era la captura **vertical** de ANV·BAR (`mobile-view`, 610×1120) entrando con
  `object-cover` en una banda 4:1: se veía una franja ampliada y borrosa del encabezado de la
  tienda. Se reemplazó por `product-quick-view` (horizontal) y se agregó soporte `portrait: true`
  para que una captura vertical futura se muestre completa. La banda pasó de altura fija
  (240/300 px) a `aspect-[16/9]` con tope de 520/560 px. La segunda es el avance automático (S8).

L7. (2026-12-22) Pedido de Daniel, verbatim:

> Agrega algo de animación al pasar de imagen

  Se implementó fade + deriva direccional (S10). La dirección se deriva del orden de las capturas
  (`index < active`), así que no hace falta guardar estado de dirección y el gesto siempre
  coincide con la miniatura elegida.

L8. (2026-12-22) Pregunta de Daniel, verbatim:

> En base a los 3 readmes que modificamos para eso 3 proyectos tocaria actualizar la información
> actual de los proyectos en el portafolio? tambien incluyendo links

  Auditoría contra los tres READMEs (main) y sus LICENSE:
  - **Ya correcto**: repos (`Datara-2`, `ANV-BAR-Web`, `AI-PDF-Generator`), licencia MIT de Datara,
    cifras 1.500+ / 301, y `/releases/latest` (mejor que el `/releases` del README).
  - **El portafolio está adelante**: la demo de ANV·BAR (`anvbarpage.danieldelosriost.workers.dev`)
    está en la ficha y **no** en el README.
  - **Faltaba y se agregó**: `Pydantic` en el stack de AI PDF (el README lo destaca como badge y es
    la capa de validación con un reintento de reparación, ahora también en el `decision`), y el
    link a `docs/examples` con los tres PDFs generados (`projects.examples` + `viewExamples`).
  - **Opcional, sin hacer**: link al panel admin de ANV·BAR (`/#/admin`); queda detrás de un login.
  - **Inconsistencia del repo, no del portafolio**: el README de Datara se describe como
    "Source-available" mientras su `LICENSE` es MIT. El portafolio dice MIT, que es lo correcto.

L9. (2026-12-22) Regla nueva del dueño, verbatim:

> El readme de cada proyecto se puede decir que es la verdad, la idea adaptar la info del
> protafolio a eso, esos pendientes por ahora dejalos así

  Consecuencias para esta feature:
  - **El README es la fuente de verdad**, no al revés: si una ficha del portafolio contradice el
    README, se corrige la ficha. Queda prohibido "mejorar" una afirmación más allá de lo que el
    README sostiene.
  - Los dos pendientes detectados en L8 (el "Source-available" de Datara y la demo ausente en el
    README de ANV·BAR) **no se tocan**: son de los repos y el dueño los deja así.
  - El link al panel admin (`/#/admin`) tampoco se agrega.
  - Se abre una revisión de las afirmaciones de las tres fichas (estado, qué es, características,
    stack, cifras y "lo difícil") contra el texto de cada README.
