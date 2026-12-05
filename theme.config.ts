import { defineThemeConfig } from '@utils/defineThemeConfig'

/**
 * Global, language-neutral theme configuration.
 * Navigation is built per-locale in `src/components/NavigationItems.astro`
 * from the i18n dictionary, so `navigation.items` is intentionally empty here.
 */
export default defineThemeConfig({
  name: 'Juan Esteban Trujillo Montes',
  id: 'juan-trujillo-portfolio',
  logo: null,
  seo: {
    title: 'Juan Esteban Trujillo Montes',
    description:
      'Portafolio de Juan Esteban Trujillo Montes — Ingeniero de Sistemas (EAFIT). Desarrollo full-stack y backend, datos e IA, y ciberseguridad.',
    author: 'Juan Esteban Trujillo Montes',
    image: null,
  },
  colors: {
    // Navy / corporate blue: one strong accent plus a muted steel blue.
    primary: '#2563eb',
    secondary: '#5b7fae',
    neutral: '#64748b',
    outline: '#f97316',
  },
  navigation: {
    darkmode: true,
    items: [],
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/JuanTrujilloM', icon: 'lucide:github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/juan-esteban-trujillo-montes-714a34365/',
      icon: 'lucide:linkedin',
    },
    { label: 'Email', href: 'mailto:juantru2211@gmail.com', icon: 'lucide:mail' },
  ],
})
