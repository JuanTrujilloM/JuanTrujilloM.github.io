/**
 * i18n dictionary — Spanish (default) and English.
 *
 * Long-form prose lives here; language-neutral facts (emails, links, tech
 * names) live in `src/data/*`. Content is faithful to `docs/PERFIL.md` and the
 * verified findings in `docs/ANALISIS.md` — no invented facts.
 */

export const languages = {
  es: 'Español',
  en: 'English',
} as const

export const defaultLang: Lang = 'es'
export type Lang = keyof typeof languages

export const ui = {
  es: {
    'meta.title': 'Juan Esteban Trujillo Montes — Full Stack, Datos, IA y Ciberseguridad',
    'meta.description':
      'Portafolio de Juan Esteban Trujillo Montes, Ingeniero de Sistemas (EAFIT). Desarrollo full-stack y backend, datos e IA, y ciberseguridad.',
    'lang.switch': 'English',
    'lang.switch.aria': 'Cambiar idioma a inglés',
    'skip.link': 'Saltar al contenido principal',

    'nav.about': 'Sobre mí',
    'nav.projects': 'Proyectos',
    'nav.stack': 'Stack',
    'nav.experience': 'Experiencia',
    'nav.contact': 'Contacto',
    'nav.menu': 'Menú',
    'nav.close': 'Cerrar',
    'nav.github.aria': 'Ir a mi perfil de GitHub, se abre en una pestaña nueva',

    'hero.role': 'Ingeniero de Sistemas en formación · Full Stack, Datos, IA y Ciberseguridad',
    'hero.headline.pre': 'Construyo',
    'hero.headline.grad': 'software',
    'hero.headline.post': 'con datos e IA.',
    'hero.tagline':
      'Estudiante de Ingeniería de Sistemas en EAFIT con experiencia en desarrollo de software, datos e IA. Me enfoco en soluciones tecnológicas de impacto real.',
    'hero.cta.projects': 'Ver proyectos',
    'hero.cta.contact': 'Contacto',
    'hero.available': 'Disponible para prácticas y oportunidades',

    'about.title': 'Sobre mí',
    'about.p1':
      'Estudiante de Ingeniería de Sistemas en la Universidad EAFIT con experiencia en desarrollo de aplicaciones web y análisis de datos. Interesado en desarrollo de software, ciberseguridad, ciencia de datos e inteligencia artificial.',
    'about.p2':
      'Destaco por mi aprendizaje autónomo, pensamiento analítico y trabajo colaborativo, con enfoque en soluciones tecnológicas de impacto real.',
    'about.education.label': 'Formación',
    'about.education.value': 'Ingeniería de Sistemas, Universidad EAFIT',
    'about.education.dates': 'Enero 2024 – Actualidad',
    'about.gpa.label': 'Promedio (PCA)',
    'about.gpa.value': '4.54 / 5.0',
    'about.location.label': 'Ubicación',
    'about.location.value': 'Medellín, Colombia',
    'about.languages.label': 'Idiomas',
    'about.languages.value': 'Español (nativo) · Inglés B2 (APTIS)',
    'about.tracks.title': 'Líneas de profundización',
    'about.tracks.intro':
      'Como parte de mi carrera de Ingeniería de Sistemas elegí dos trayectorias de especialización que orientan mi perfil hacia los datos y la inteligencia artificial.',
    'about.tracks.courses': 'materias',

    'projects.title': 'Proyectos destacados',
    'projects.subtitle':
      'Una selección de proyectos que muestran mi trabajo full-stack, de backend y de datos/IA.',
    'projects.problem': 'Problema',
    'projects.role': 'Mi rol',
    'projects.decisions': 'Decisiones técnicas',
    'projects.stack': 'Stack',
    'projects.repo': 'Repositorio',
    'projects.demo': 'Demo',
    'projects.video': 'Video demo',
    'projects.badge.team': 'Proyecto de equipo',
    'projects.badge.private': 'Repositorio privado',
    'projects.badge.featured': 'Destacado',

    'stack.title': 'Stack técnico',
    'stack.subtitle': 'Tecnologías y herramientas con las que trabajo.',
    'stack.cat.languages': 'Lenguajes',
    'stack.cat.frameworks': 'Frameworks y librerías',
    'stack.cat.data': 'Datos e IA',
    'stack.cat.databases': 'Bases de datos',
    'stack.cat.devops': 'DevOps y contenedores',
    'stack.cat.tools': 'Herramientas',

    'experience.title': 'Experiencia',
    'experience.subtitle': 'Trayectoria laboral y académica.',
    'experience.present': 'Actualidad',

    'contact.title': 'Contacto',
    'contact.subtitle':
      '¿Tienes una oportunidad o quieres saber más sobre mi trabajo? Escríbeme.',
    'contact.email': 'Correo',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.phone': 'Teléfono',
    'contact.cta': 'Enviar correo',

    'footer.built':
      'Construido con Astro y Tailwind CSS sobre la plantilla accessible-astro-starter (MIT).',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.top': 'Volver arriba',

    'notfound.title': 'Página no encontrada',
    'notfound.text': 'La página que buscas no existe o fue movida.',
    'notfound.cta': 'Volver al inicio',
  },
  en: {
    'meta.title': 'Juan Esteban Trujillo Montes — Full Stack, Data, AI & Cybersecurity',
    'meta.description':
      'Portfolio of Juan Esteban Trujillo Montes, Systems Engineering student (EAFIT). Full-stack and backend development, data & AI, and cybersecurity.',
    'lang.switch': 'Español',
    'lang.switch.aria': 'Switch language to Spanish',
    'skip.link': 'Skip to main content',

    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.stack': 'Stack',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.github.aria': 'Go to my GitHub profile, opens in a new tab',

    'hero.role': 'Systems Engineering student · Full Stack, Data, AI & Cybersecurity',
    'hero.headline.pre': 'I build',
    'hero.headline.grad': 'software',
    'hero.headline.post': 'with data & AI.',
    'hero.tagline':
      'Systems Engineering student at EAFIT with experience in software development, data and AI. I focus on technology solutions with real-world impact.',
    'hero.cta.projects': 'View projects',
    'hero.cta.contact': 'Contact',
    'hero.available': 'Open to internships and opportunities',

    'about.title': 'About me',
    'about.p1':
      'Systems Engineering student at Universidad EAFIT with experience in web application development and data analysis. Interested in software development, cybersecurity, data science and artificial intelligence.',
    'about.p2':
      'I stand out for my self-directed learning, analytical thinking and collaborative work, with a focus on technology solutions that have real impact.',
    'about.education.label': 'Education',
    'about.education.value': 'Systems Engineering, Universidad EAFIT',
    'about.education.dates': 'January 2024 – Present',
    'about.gpa.label': 'GPA',
    'about.gpa.value': '4.54 / 5.0',
    'about.location.label': 'Location',
    'about.location.value': 'Medellín, Colombia',
    'about.languages.label': 'Languages',
    'about.languages.value': 'Spanish (native) · English B2 (APTIS)',
    'about.tracks.title': 'Specialization tracks',
    'about.tracks.intro':
      'As part of my Systems Engineering degree I chose two specialization tracks that steer my profile toward data and artificial intelligence.',
    'about.tracks.courses': 'courses',

    'projects.title': 'Featured projects',
    'projects.subtitle':
      'A selection of projects showcasing my full-stack, backend and data/AI work.',
    'projects.problem': 'Problem',
    'projects.role': 'My role',
    'projects.decisions': 'Technical decisions',
    'projects.stack': 'Stack',
    'projects.repo': 'Repository',
    'projects.demo': 'Live demo',
    'projects.video': 'Video demo',
    'projects.badge.team': 'Team project',
    'projects.badge.private': 'Private repository',
    'projects.badge.featured': 'Featured',

    'stack.title': 'Tech stack',
    'stack.subtitle': 'Technologies and tools I work with.',
    'stack.cat.languages': 'Languages',
    'stack.cat.frameworks': 'Frameworks & libraries',
    'stack.cat.data': 'Data & AI',
    'stack.cat.databases': 'Databases',
    'stack.cat.devops': 'DevOps & containers',
    'stack.cat.tools': 'Tools',

    'experience.title': 'Experience',
    'experience.subtitle': 'Professional and academic background.',
    'experience.present': 'Present',

    'contact.title': 'Contact',
    'contact.subtitle':
      'Have an opportunity or want to know more about my work? Get in touch.',
    'contact.email': 'Email',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.phone': 'Phone',
    'contact.cta': 'Send an email',

    'footer.built':
      'Built with Astro and Tailwind CSS on top of the accessible-astro-starter template (MIT).',
    'footer.rights': 'All rights reserved.',
    'footer.top': 'Back to top',

    'notfound.title': 'Page not found',
    'notfound.text': 'The page you are looking for does not exist or was moved.',
    'notfound.cta': 'Back to home',
  },
} as const

export type UIKey = keyof (typeof ui)['es']

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key]
  }
}

/** Returns the locale that a given URL pathname belongs to. */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/')
  if (seg in languages) return seg as Lang
  return defaultLang
}
