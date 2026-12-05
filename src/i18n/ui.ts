/**
 * i18n dictionary — English (default) and Spanish.
 *
 * Long-form prose lives here; language-neutral facts (emails, links, tech
 * names) live in `src/data/*`. Content is faithful to `docs/PERFIL.md` and the
 * verified findings in `docs/ANALISIS.md` — no invented facts.
 */

export const languages = {
  es: 'Español',
  en: 'English',
} as const

export const defaultLang: Lang = 'en'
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

    'hero.role.line1': 'Ingeniero de Sistemas en formación',
    'hero.role.line2': 'Desarrollo de Software · Ingeniería de Datos · IA · Ciberseguridad',
    'hero.headline.pre': 'Trabajo con',
    'hero.headline.grad': 'datos e IA',
    'hero.headline.post': 'para construir software.',
    'hero.tagline':
      'Me enfoco en ingeniería de datos e inteligencia artificial: construyo sistemas que convierten datos en decisiones. Complemento ese trabajo con desarrollo de software y una formación en Ingeniería de Sistemas en la Universidad EAFIT.',
    'hero.cta.projects': 'Ver proyectos',
    'hero.cta.contact': 'Contacto',
    'hero.available': 'Disponible para prácticas y oportunidades',

    'about.title': 'Sobre mí',
    'about.p1':
      'Mi enfoque está en la ingeniería de datos y la inteligencia artificial, con base en el desarrollo de software y el análisis de datos. Soy estudiante de Ingeniería de Sistemas en la Universidad EAFIT.',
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
    'projects.subtitle': 'Una selección de proyectos representativos de mi trabajo.',
    'projects.problem': 'Problema',
    'projects.role': 'Mi rol',
    'projects.decisions': 'Decisiones técnicas',
    'projects.stack': 'Stack',
    'projects.repo': 'Repositorio',
    'projects.demo': 'Demo',
    'projects.video': 'Video demo',
    'projects.media.play': 'Reproducir video',
    'projects.media.pause': 'Pausar video',
    'projects.media.back': 'Retroceder 5 segundos',
    'projects.media.forward': 'Adelantar 5 segundos',
    'projects.media.seek': 'Posición del video',
    'projects.media.speed': 'Velocidad de reproducción',
    'projects.media.expand': 'Ampliar',
    'projects.media.fullscreen': 'Pantalla completa',
    'projects.media.close': 'Cerrar vista ampliada',
    'projects.media.prev': 'Anterior',
    'projects.media.next': 'Siguiente',
    'projects.media.gallery': 'Galería',
    'projects.media.video': 'Video',
    'projects.badge.team': 'Proyecto de equipo',
    'projects.badge.company': 'Proyecto empresarial',
    'projects.group.count': 'proyectos',
    'projects.group.show': 'Ver proyectos',
    'projects.group.hide': 'Ocultar proyectos',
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
    'contact.subtitle': '¿Tienes una oportunidad o quieres saber más sobre mi trabajo? Escríbeme.',
    'contact.email': 'Correo',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.cta': 'Enviar correo',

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

    'hero.role.line1': 'Systems Engineering student',
    'hero.role.line2': 'Software Development · Data Engineering · AI · Cybersecurity',
    'hero.headline.pre': 'I work with',
    'hero.headline.grad': 'data & AI',
    'hero.headline.post': 'to build software.',
    'hero.tagline':
      'My focus is data engineering and artificial intelligence: I build systems that turn data into decisions. I complement that with software development and a Systems Engineering background at Universidad EAFIT.',
    'hero.cta.projects': 'View projects',
    'hero.cta.contact': 'Contact',
    'hero.available': 'Open to internships and opportunities',

    'about.title': 'About me',
    'about.p1':
      'My focus is data engineering and artificial intelligence, grounded in software development and data analysis. I am a Systems Engineering student at Universidad EAFIT.',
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
    'projects.subtitle': 'A selection of projects that represent my work.',
    'projects.problem': 'Problem',
    'projects.role': 'My role',
    'projects.decisions': 'Technical decisions',
    'projects.stack': 'Stack',
    'projects.repo': 'Repository',
    'projects.demo': 'Live demo',
    'projects.video': 'Video demo',
    'projects.media.play': 'Play video',
    'projects.media.pause': 'Pause video',
    'projects.media.back': 'Back 5 seconds',
    'projects.media.forward': 'Forward 5 seconds',
    'projects.media.seek': 'Video position',
    'projects.media.speed': 'Playback speed',
    'projects.media.expand': 'Enlarge',
    'projects.media.fullscreen': 'Full screen',
    'projects.media.close': 'Close enlarged view',
    'projects.media.prev': 'Previous',
    'projects.media.next': 'Next',
    'projects.media.gallery': 'Gallery',
    'projects.media.video': 'Video',
    'projects.badge.team': 'Team project',
    'projects.badge.company': 'Company project',
    'projects.group.count': 'projects',
    'projects.group.show': 'Show projects',
    'projects.group.hide': 'Hide projects',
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
    'contact.subtitle': 'Have an opportunity or want to know more about my work? Get in touch.',
    'contact.email': 'Email',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.cta': 'Send an email',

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
