# Investigación de Plantillas — Portafolio

> Fase 2. Fuente: búsqueda web + verificación de licencia/stack/estrellas vía API de GitHub (`gh`) al 2026-07-30.
> Objetivo: elegir base para un portafolio **rápido, accesible, bilingüe ES/EN**, mantenible por Juan (perfil backend/full-stack + IA).

---

## 1. Criterios duros aplicados

| Criterio | Regla |
|----------|-------|
| **Licencia** | Debe permitir uso personal y modificación. Se descartan/penalizan: sin licencia, y no-comerciales (CC BY-NC). |
| **Stack mantenible** | Prioridad **Astro** o **Next.js + Tailwind** (Juan ya usa Tailwind/React/TS). |
| **Rendimiento** | Preferible estático, JS mínimo. Astro (islands, 0 JS por defecto) puntúa alto. |
| **Responsive + accesible** | Responsive obligatorio; bonus si declara WCAG/Lighthouse alto. |
| **Bilingüe ES/EN** | Debe ser viable un toggle de idioma. *Casi ninguna plantilla lo trae de fábrica* → se valora i18n nativo (Astro v4+ / Next.js lo soportan). |

> ⚠️ **Nota clave sobre i18n:** de las 13 plantillas revisadas, solo 2 traen i18n integrado. El resto exige añadirlo. Como el bilingüe **hay que implementarlo casi siempre a mano**, deja de ser un factor de descarte y pasa a favorecer un stack con i18n nativo (Astro) o construir a medida.

---

## 2. Tabla comparativa (13 plantillas)

| # | Plantilla | Stack | Licencia | ⭐ | Últ. push | i18n | Encaje |
|---|-----------|-------|----------|----|-----------|------|--------|
| 1 | [Gothsec/Astro-portfolio](https://github.com/Gothsec/Astro-portfolio) · [demo](https://oscarhernandez.vercel.app/) | Astro + React + TS + Tailwind | **MIT** | 248 | 2026-07 | ❌ (añadir) | **Alto** |
| 2 | [markhorn-dev/astro-sphere](https://github.com/markhorn-dev/astro-sphere) · [demo](https://astro-sphere-demo.vercel.app) | Astro + Tailwind (0 JS) | **MIT** | 681 | 2025-06 | ❌ (añadir) | **Alto** |
| 3 | [markhorn-dev/astro-nano](https://github.com/markhorn-dev/astro-nano) | Astro + Tailwind (0 JS) | **MIT** | 912 | 2025-06 | ❌ | Alto |
| 4 | [incluud/accessible-astro-starter](https://github.com/incluud/accessible-astro-starter) · [demo](https://accessible-astro-starter.incluud.dev/) | **Astro 6** + Tailwind 4 + TS + MDX | **MIT** | 1175 | 2026-07 | ❌ (añadir) | **Muy alto** (a11y) |
| 5 | [nicremo/astro-multilingual-portfolio-template](https://github.com/nicremo/astro-multilingual-portfolio-template) · [demo](https://astro-multilingual-portfolio-templa.vercel.app) | Astro SSG + Tailwind | **MIT** | 46 | 2025-11 | ✅ **nativo** (EN/DE) | Alto (i18n) |
| 6 | [manuelernestog/astrofy](https://github.com/manuelernestog/astrofy) · [demo](https://astrofy-template.netlify.app/) | Astro + Tailwind | **MIT** | 1414 | **2024-07** | ❌ | Medio (desactualizado) |
| 7 | [MaeWolff/astro-portfolio-template](https://github.com/MaeWolff/astro-portfolio-template) | Astro + Tailwind | **MIT** | 259 | 2025-03 | ❌ | Medio |
| 8 | [satnaing/astro-paper](https://github.com/satnaing/astro-paper) · [demo](https://astro-paper.pages.dev/) | Astro + Tailwind | **MIT** | 4901 | 2026-07 | ❌ | Medio (blog-first) |
| 9 | [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio) · [demo](https://portfolio-magicui.vercel.app) | Next.js 14 + shadcn + Magic UI | **MIT** | 1437 | 2026-01 | ❌ | Medio (muy animado) |
| 10 | [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com) · [demo](https://chanhdai.com) | Next.js + shadcn | **MIT** | 2154 | 2026-07 | ❌ | Medio (sitio personal) |
| 11 | [PxlSyl/tailwind-nextjs-starter-blog-i18n](https://github.com/PxlSyl/tailwind-nextjs-starter-blog-i18n) · [demo](https://tailwind-nextjs-starter-blog-i18n.vercel.app/) | Next.js + Tailwind | **MIT** | 186 | 2026-04 | ✅ **nativo** | Medio (blog-first) |
| 12 | [once-ui-system/magic-portfolio](https://github.com/once-ui-system/magic-portfolio) · [demo](https://magic-portfolio.com) | Next.js + Once UI | ⚠️ **CC BY-NC 4.0** | 1362 | 2026-06 | parcial | Bajo (licencia) |
| 13 | [said7388/developer-portfolio](https://github.com/said7388/developer-portfolio) · [demo](https://abusaid.netlify.app) | Next.js + Tailwind | ❌ **SIN licencia** | 2389 | 2026-06 | ❌ | Bajo (licencia) |

### Pros / contras de los mejor posicionados

**1. Gothsec/Astro-portfolio** · *Pros:* moderno, mantenido (2026-07), es una plantilla genuina (no el sitio personal de alguien), Astro con islands de React, TS + Tailwind → Juan lo mantiene sin fricción; estructura de tarjetas de proyecto que calza con tus 8 proyectos. *Contras:* sin i18n (hay que añadir Astro i18n); comunidad mediana (248⭐).

**2. markhorn-dev/astro-sphere** · *Pros:* estático puro, **0 JS por defecto**, "lightning fast" → alineado con tu prioridad de velocidad; portfolio + blog; MIT; buen Lighthouse. *Contras:* sin i18n; estética minimalista quizá "sobria" para destacar 8 proyectos con narrativa.

**3. incluud/accessible-astro-starter** · *Pros:* **accesibilidad primero de verdad** — WCAG **2.2 AA** + European Accessibility Act, skip-links, focus visible, landmarks, `.sr-only`, toggles de **dark mode / alto contraste / reduced-motion**, command launcher (Cmd/Ctrl+K), fuente Atkinson Hyperlegible. Stack **Astro 6 + Tailwind 4 + TS + MDX** (el más actual de la tabla), MIT, 1175⭐, mantenido (2026-07). **Ya incluye componentes de portafolio** (`FeaturedProjects.astro`, páginas de portafolio y blog), **formulario de contacto con validación accesible** y componente SEO. *Contras:* estética neutra/utilitaria (menos "diseñada" que Gothsec); trae bastante de ejemplo que hay que **podar**; depende de 2 paquetes del mismo autor (`accessible-astro-components`, `-launcher`, MIT); **sin i18n** (igual que casi todas). **Corrección:** en la versión anterior de este doc lo describí como "starter genérico sin layout de portafolio" — es inexacto: sí trae portafolio, proyectos y contacto.

**4. nicremo/astro-multilingual-portfolio-template** · *Pros:* **único con i18n nativo** pensado para portafolio (EN/DE → fácil ES/EN), WCAG AA, dark/light, MIT. *Contras:* poco probado (46⭐), diseño menos pulido que otros.

**5. manuelernestog/astrofy** · *Pros:* clásico portfolio+blog+CV, MIT, 1414⭐, muy documentado. *Contras:* **último commit 2024-07** (Astro antiguo, sin mantenimiento reciente).

---

## 3. Filtro de licencias (regla tuya: no copiar sin verificar)

- ❌ **said7388/developer-portfolio** — **no tiene archivo LICENSE**. Sin licencia = "todos los derechos reservados" por defecto: **no se puede reutilizar legalmente** aunque sea popular. Descartada como base.
- ⚠️ **once-ui-system/magic-portfolio** — **CC BY-NC 4.0**: uso **no comercial** + **atribución obligatoria**. Un portafolio personal probablemente cae en "no comercial", pero no puedes quitar la atribución ni usarlo con fines comerciales. La descarto para evitar zonas grises.
- ✅ El resto (Astro-portfolio, astro-sphere, astro-nano, accessible-astro-starter, astrofy, astro-paper, magicui/portfolio, chanhdai, nicremo, PxlSyl, MaeWolff) son **MIT** → uso/modificación libres con conservar el aviso de copyright.

> En Fase 3, sea cual sea la elección, **no copiaré textos ni assets propios del autor** (fotos, nombre, proyectos de ejemplo): solo estructura/estilos que la licencia permite. Todo el contenido saldrá de `PERFIL.md` y `ANALISIS.md`.

---

## 4. Recomendación

### Las mejores plantillas (revisado)

1. **incluud/accessible-astro-starter (MIT)** — dado que **la accesibilidad es tu prioridad declarada**, esta es la base lista más alineada: Astro 6 + Tailwind 4 + TS, WCAG 2.2 AA + EAA, ya trae portafolio/proyectos/contacto/SEO y toggles de accesibilidad. La mejor si vamos con plantilla.
2. **Gothsec/Astro-portfolio (MIT)** — la más "diseñada"/vistosa: Astro + TS + Tailwind, mantenida, portfolio-shaped.
3. **markhorn-dev/astro-sphere (MIT)** — la más rápida/estática (0 JS) si priorizas Lighthouse por encima de todo.

*(Para i18n de fábrica: `nicremo/astro-multilingual-portfolio-template`, pero menos probado.)*

### 3ª alternativa — Diseñar desde cero con **Astro + Tailwind**

Proyecto nuevo Astro + Tailwind, con i18n nativo de Astro para el toggle ES/EN, usando 1–2 plantillas MIT de arriba solo como **referencia de diseño**.

### 👉 Mi elección: la **opción 3 (desde cero con Astro + Tailwind)**

Motivos:
- **El bilingüe hay que implementarlo casi siempre a mano** (solo 2 de 13 lo traen). Partir de Astro con su **i18n nativo** lo hace limpio, en vez de forzar i18n dentro de una plantilla que no lo contempla.
- Tu contenido es **a medida**: 8 proyectos con narrativa para reclutador técnico, algunos privados/colaborativos (Legal-Docs, labsoft-mobility, TrainerView de Alejoso) que una plantilla genérica no modela bien.
- **Rendimiento y accesibilidad** son más fáciles de garantizar controlando el marcado; Astro envía **0 JS por defecto** → alineado con tu prioridad "velocidad/accesibilidad sobre animaciones".
- **Sin enredos de licencia/atribución.**
- Es **mantenible** por ti (ya usas Tailwind, TS y React; Astro es cercano) y el trabajo de montaje lo hago yo en Fase 3.
- *Contra honesto:* algo más de trabajo inicial que clonar una plantilla — pero ese trabajo corre por mi cuenta.

**Si prefieres ir más rápido/seguro:** la mejor "plantilla lista" es **Gothsec/Astro-portfolio**, sobre la que añadiría el i18n ES/EN.

---

## 5. Decisión que necesito de ti

¿Con cuál avanzo en Fase 3?
- **(A)** Desde cero con Astro + Tailwind *(máximo control; el bilingüe y a11y a medida)*.
- **(B)** **incluud/accessible-astro-starter (MIT)** como base + i18n *(mejor base lista si priorizas accesibilidad)*.
- **(C)** Gothsec/Astro-portfolio (MIT) como base + i18n *(más vistosa)*.
- **(D)** markhorn-dev/astro-sphere (MIT) como base + i18n *(máxima velocidad)*.
- **(E)** Otra de la tabla / una combinación.

*(En todos los casos: Astro + Tailwind, bilingüe ES/EN, deploy a GitHub Pages o Vercel.)*

---

## Fuentes

- [15 Best Free Astro 5 Templates (AdminLTE)](https://adminlte.io/blog/free-astro-templates/) · [Best Astro Portfolio Templates (Themefisher)](https://themefisher.com/best-astro-portfolio-templates)
- [GitHub Topics: astro portfolio-template](https://github.com/topics/portfolio-template?l=astro) · [nextjs-portfolio-template](https://github.com/topics/nextjs-portfolio-template)
- Repos verificados vía `gh` (licencia/estrellas/último push): enlaces en la tabla §2.
