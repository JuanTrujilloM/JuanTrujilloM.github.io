import { defineConfig } from 'astro/config'
import { fileURLToPath } from 'url'
import icon from 'astro-icon'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'

// Vite configuration with path aliases and SCSS settings
const viteConfig = {
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [fileURLToPath(new URL('./src/assets', import.meta.url))],
        logger: {
          warn: () => {},
        },
      },
    },
  },
  plugins: [tailwindcss()],
  // @astrojs/react's dev client imports react-dom/client via @astrojs/react-renderer,
  // which Vite's dep scan misses; without this the CJS file is served raw and islands
  // fail to hydrate in `astro dev` (production builds are unaffected).
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-dom/client'],
  },
  resolve: {
    alias: {
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
      '@layouts': fileURLToPath(new URL('./src/layouts', import.meta.url)),
      '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
      '@data': fileURLToPath(new URL('./src/data', import.meta.url)),
      '@i18n': fileURLToPath(new URL('./src/i18n', import.meta.url)),
      '@pages': fileURLToPath(new URL('./src/pages', import.meta.url)),
      '@public': fileURLToPath(new URL('./public', import.meta.url)),
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
      '@theme-config': fileURLToPath(new URL('./theme.config.ts', import.meta.url)),
    },
  },
}

// https://astro.build/config
export default defineConfig({
  compressHTML: true,
  // GitHub Pages user site — served at the domain root.
  site: 'https://juantrujillom.github.io',
  // Bilingual ES/EN. English is the default and lives at the root (`/`),
  // Spanish is served under `/es/`.
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [icon(), sitemap(), react()],
  vite: viteConfig,
})
