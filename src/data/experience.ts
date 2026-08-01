/**
 * Work & academic experience. Faithful to docs/PERFIL.md (dates and bullets
 * transcribed, translated to English without adding facts). Most recent first.
 */

import type { Localized, LocalizedList } from './projects'

export type Experience = {
  role: Localized
  org: string
  period: Localized
  bullets: LocalizedList
}

export const experience: Experience[] = [
  {
    org: 'Forjas Bolívar S.A.',
    role: {
      es: 'Inmersión Talento — Área de Talento Humano',
      en: 'Talent Immersion — Human Resources',
    },
    period: { es: 'Abril 2026 – Agosto 2026', en: 'April 2026 – August 2026' },
    bullets: {
      es: [
        'Desarrollo de un chatbot de atención en Talento Humano ("Forja Talento") con Botpress, desplegado vía widget web y código QR, con un menú de 8 opciones de autoservicio para colaboradores.',
        'Diseño e implementación de una aplicación en AppSheet para la gestión de registros de capacitación, con tablas relacionales y un dashboard de seguimiento con 4 gráficos.',
        'Exploración y digitalización de documentos internos de RRHH (reglamento interno de trabajo) mediante plataformas no-code.',
        'Apoyo en proyectos de digitalización y optimización de procesos del área de Talento Humano.',
      ],
      en: [
        'Built an HR support chatbot ("Forja Talento") with Botpress, deployed via a web widget and QR code, with an 8-option self-service menu for employees.',
        'Designed and implemented an AppSheet application to manage training records, with relational tables and a tracking dashboard with 4 charts.',
        'Explored and digitized internal HR documents (internal work regulations) using no-code platforms.',
        'Supported digitalization and process-optimization projects within the HR area.',
      ],
    },
  },
  {
    org: 'Zupi Fintech S.A.S.',
    role: {
      es: 'Desarrollador de Proyectos y Dashboards',
      en: 'Projects & Dashboards Developer',
    },
    period: { es: 'Agosto 2025 – Diciembre 2025', en: 'August 2025 – December 2025' },
    bullets: {
      es: [
        'Desarrollo de dashboards y aplicaciones orientadas a análisis financiero.',
        'Diseño y ejecución de proyectos tecnológicos alineados con los objetivos de la compañía.',
        'Elaboración de informes semanales de avance.',
      ],
      en: [
        'Built dashboards and applications focused on financial analysis.',
        'Designed and executed technology projects aligned with company goals.',
        'Produced weekly progress reports.',
      ],
    },
  },
  {
    org: 'Universidad EAFIT',
    role: {
      es: 'Monitor Académico de Base de Datos',
      en: 'Databases Teaching Assistant',
    },
    period: { es: 'Semestre 2025-2', en: 'Semester 2025-2' },
    bullets: {
      es: [
        'Acompañamiento a estudiantes en el aprendizaje de fundamentos y prácticas de bases de datos.',
        'Refuerzo de conceptos teóricos y guía en la resolución de talleres.',
        'Apoyo a la docencia en actividades académicas.',
      ],
      en: [
        'Guided students learning database fundamentals and practices.',
        'Reinforced theoretical concepts and helped solve workshop assignments.',
        'Supported teaching in academic activities.',
      ],
    },
  },
]
