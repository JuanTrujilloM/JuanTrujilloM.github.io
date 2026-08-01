/**
 * Language-neutral facts (contact details, links, tech names).
 * Source of truth: docs/PERFIL.md. Do not invent values here.
 */

export const contact = {
  name: 'Juan Esteban Trujillo Montes',
  emailPersonal: 'juantru2211@gmail.com',
  emailInstitutional: 'jetrujillm@eafit.edu.co',
  phone: '305 293 60 80',
  location: 'Medellín, Colombia',
  linkedin: 'https://www.linkedin.com/in/juan-esteban-trujillo-montes-714a34365/',
  github: 'https://github.com/JuanTrujilloM',
}

export type Social = { label: string; href: string; icon: string }

export const socials: Social[] = [
  { label: 'GitHub', href: contact.github, icon: 'lucide:github' },
  { label: 'LinkedIn', href: contact.linkedin, icon: 'lucide:linkedin' },
  { label: 'Email', href: `mailto:${contact.emailPersonal}`, icon: 'lucide:mail' },
]

/**
 * Academic specialization tracks (líneas de profundización) and their courses.
 * Track names provided by Juan. `courses` must be filled with the real course
 * names — do not invent them.
 */
export type Track = {
  name: { es: string; en: string }
  icon: string
  courses: { es: string[]; en: string[] }
}

export const tracks: Track[] = [
  {
    name: { es: 'Ingeniería de Datos', en: 'Data Engineering' },
    icon: 'lucide:database',
    courses: {
      es: [
        'Sistemas Intensivos de Datos',
        'Bases de Datos Avanzadas',
        'Gestión y Gobernanza de Datos',
      ],
      en: [
        'Data-Intensive Systems',
        'Advanced Databases',
        'Data Management & Governance',
      ],
    },
  },
  {
    name: { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
    icon: 'lucide:brain-circuit',
    courses: {
      es: [
        'Redes Neuronales y Aprendizaje Profundo',
        'Fundamentos de Aprendizaje Automático',
        'Tópicos Especiales y Aplicaciones en Inteligencia Artificial',
      ],
      en: [
        'Neural Networks & Deep Learning',
        'Foundations of Machine Learning',
        'Special Topics & Applications in AI',
      ],
    },
  },
]

/** Stack grouped by category. `labelKey` maps to a `stack.cat.*` i18n key. */
export type StackCategory = { labelKey: string; items: string[] }

export const stack: StackCategory[] = [
  {
    labelKey: 'stack.cat.languages',
    items: ['Python', 'Java', 'C++', 'PHP', 'JavaScript', 'TypeScript'],
  },
  {
    labelKey: 'stack.cat.frameworks',
    items: ['Django', 'Laravel', 'Node.js', 'Express.js', 'NestJS', 'React', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    labelKey: 'stack.cat.data',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'scikit-learn', 'XGBoost', 'SHAP', 'LLMs / RAG'],
  },
  {
    labelKey: 'stack.cat.databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    labelKey: 'stack.cat.devops',
    items: ['Docker', 'Docker Compose', 'CI/CD (GitHub Actions)', 'Git', 'GitHub'],
  },
  {
    labelKey: 'stack.cat.tools',
    items: ['VS Code', 'Cursor', 'RStudio', 'Botpress', 'AppSheet', 'Linux'],
  },
]
