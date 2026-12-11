/**
 * Work & academic experience, most recent first. Older entries follow
 * docs/PERFIL.md. The immersion entry summarizes its three projects and stays
 * general on purpose (company work: no internal names, figures or content).
 * The LabSoft entry covers only the user's own commits in each project.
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
    org: 'LabSoft — Universidad EAFIT',
    role: {
      es: 'Desarrollador en un grupo de desarrollo liderado por un profesor',
      en: 'Developer at a professor-led development group',
    },
    period: { es: 'Junio 2026 – Actualidad', en: 'June 2026 – Present' },
    bullets: {
      es: [
        'LabSoft Mobility: rol que tramita los presupuestos aprobados, cinco nuevos tipos de presupuesto (desde el modelo y la API hasta los formularios en Vue) y exportación a Excel.',
        'Programas de asignaturas: modelos y API de cursos y programas, buscador en Vue y carga masiva desde el administrador.',
        'LabSoft TaskBoard: base de la aplicación, con backend, autenticación JWT, modelo de datos, pantallas de gestión y despliegue con Docker.',
        'LabSoft Cacao: únicamente la parte web, con la API que guarda las inspecciones, su envío desde la PWA y la ubicación de cada foto.',
        'LabSoft Presenter: adaptación de la aplicación a Windows y Linux y generación de los instalables descargables.',
      ],
      en: [
        'LabSoft Mobility: the role that processes approved budgets, five new budget types (from the model and API to the Vue forms) and Excel export.',
        'Course Programs: course and program models and API, the Vue search screen and bulk upload from the admin.',
        'LabSoft TaskBoard: the application foundation, with backend, JWT authentication, data model, management screens and Docker deployment.',
        'LabSoft Cacao: the web side only, with the API that stores inspections, sending them from the PWA and locating each photo.',
        'LabSoft Presenter: brought the application to Windows and Linux and produced the downloadable builds.',
      ],
    },
  },
  {
    org: 'Forjas Bolívar S.A.',
    role: {
      es: 'Inmersión Talento — Área de Talento Humano',
      en: 'Talent Immersion — Human Resources',
    },
    period: { es: 'Abril 2026 – Diciembre 2026', en: 'April 2026 – December 2026' },
    bullets: {
      es: [
        'Asistente virtual de Talento Humano: chatbot web de autoservicio en Botpress, con menús guiados y respuestas validadas por el área para las consultas frecuentes de los colaboradores.',
        'Digitalización de actas de capacitación: aplicación en AppSheet que reemplaza el formato en papel, con registro de asistentes, firma digital y tablero de seguimiento.',
        'Centralización de la información de empleados: plataforma web interna (Django REST, Vue 3 con TypeScript y SQL Server) con acceso según el perfil, historial de cambios, reportes, analítica y alertas de vencimiento de contratos.',
        'Documentación técnica y registro de decisiones para el traspaso de las soluciones.',
      ],
      en: [
        'HR Virtual Assistant: self-service web chatbot in Botpress, with guided menus and department-approved answers to employees’ frequent questions.',
        'Training Records Digitization: AppSheet application that replaces the paper form, with attendee records, digital signatures and a tracking dashboard.',
        'Employee Information Hub: internal web platform (Django REST, Vue 3 with TypeScript and SQL Server) with profile-based access, change history, reports, analytics and contract expiry alerts.',
        'Technical documentation and decision records to hand the solutions over.',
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
