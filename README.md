# Portafolio — Juan Esteban Trujillo Montes

Portafolio personal bilingüe (ES/EN) construido con **Astro 6 + Tailwind CSS 4**, sobre la plantilla [accessible-astro-starter](https://github.com/incluud/accessible-astro-starter) (MIT). Prioriza **rendimiento** (estático, 0 JS por defecto) y **accesibilidad** (WCAG 2.2 AA).

- **Sitio:** https://juantrujillom.github.io
- **Español (por defecto):** `/` · **English:** `/en/`

---

## Requisitos

- Node.js **22.12+** (ver `.nvmrc`)
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

El sitio queda en `http://localhost:4321`.

```bash
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve dist/ localmente para revisar el build
```

---

## Dónde está el contenido

Todo el contenido sale de archivos de datos; **no hay texto “quemado” en los componentes**. Para actualizar el portafolio editas estos archivos:

| Qué quieres cambiar | Archivo |
|---------------------|---------|
| Textos de interfaz y secciones (hero, títulos, “sobre mí”, etiquetas) en ES/EN | `src/i18n/ui.ts` |
| Datos de contacto, redes y **stack técnico** | `src/data/site.ts` |
| **Proyectos** (los 8, bilingües) | `src/data/projects.ts` |
| **Experiencia** laboral/académica (bilingüe) | `src/data/experience.ts` |
| Colores de marca, nombre, SEO | `theme.config.ts` |
| Favicon | `public/favicon.svg` |

> La fuente de verdad del perfil está en [`docs/PERFIL.md`](docs/PERFIL.md). El análisis de repos y las decisiones están en [`docs/ANALISIS.md`](docs/ANALISIS.md) y [`docs/PLANTILLAS.md`](docs/PLANTILLAS.md).

### Añadir o editar un proyecto

En `src/data/projects.ts`, cada proyecto tiene esta forma (campos en español e inglés):

```ts
{
  slug: 'mi-proyecto',
  name: 'Mi Proyecto',
  featured: true,          // muestra la insignia "Destacado"
  team: true,              // opcional: insignia "Proyecto de equipo"
  private: true,           // opcional: insignia "Repositorio privado"
  tagline:  { es: '…', en: '…' },
  problem:  { es: '…', en: '…' },
  role:     { es: '…', en: '…' },
  decisions:{ es: ['…', '…'], en: ['…', '…'] },
  stack: ['Tech1', 'Tech2'],
  links: [
    { type: 'repo',  href: 'https://github.com/…' },
    { type: 'demo',  href: 'https://…' },   // opcional
    { type: 'video', href: 'https://…' },   // opcional
  ],
}
```

Si `links` está vacío (`[]`), no se muestran botones (útil para repos privados).

### Idiomas (i18n)

- Español es el idioma por defecto y se sirve en la raíz (`/`). Inglés en `/en/`.
- El toggle de idioma está en la barra de navegación.
- Para cambiar textos de interfaz, edita el diccionario en `src/i18n/ui.ts` (claves con versión `es` y `en`).

---

## Despliegue (GitHub Pages)

El repositorio incluye un workflow en `.github/workflows/deploy.yml` que **construye y publica** el sitio en cada push a `main`.

**Configuración única (una sola vez):** en GitHub → **Settings → Pages → Build and deployment → Source**, selecciona **GitHub Actions**.

Después de eso, cada `git push` a `main` actualiza el sitio automáticamente. También puedes lanzarlo manualmente desde la pestaña **Actions → Deploy to GitHub Pages → Run workflow**.

> El `site` está configurado en `astro.config.mjs` como `https://juantrujillom.github.io`. Como es un *user site* (raíz del dominio), no se necesita `base`.

---

## Accesibilidad y rendimiento

- Astro envía **0 JavaScript por defecto**; solo se hidrata lo imprescindible (menú, toggles).
- Preferencias integradas: **modo oscuro**, **alto contraste** y **reduce-motion**.
- Navegación por teclado, skip-links, `aria-*`, HTML semántico y un *command launcher* (**Ctrl/⌘ + K**).
- Tipografía **Atkinson Hyperlegible** (alta legibilidad).

## Créditos y licencia

- Basado en [accessible-astro-starter](https://github.com/incluud/accessible-astro-starter) de Incluud (MIT). Su licencia se conserva en `LICENSE.incluud-astro-starter`.
- Código de este portafolio bajo licencia MIT (ver `LICENSE`).
