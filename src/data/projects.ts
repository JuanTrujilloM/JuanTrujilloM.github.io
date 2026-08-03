/**
 * Featured projects. Content is faithful to docs/PERFIL.md and the verified
 * findings in docs/ANALISIS.md. Team-project roles are described conservatively
 * and are pending Juan's validation (see docs/ANALISIS.md §8).
 */

export type Localized = { es: string; en: string }
export type LocalizedList = { es: string[]; en: string[] }
export type ProjectLink = { type: 'repo' | 'demo' | 'video'; href: string }

export type Project = {
  slug: string
  name: string
  tagline: Localized
  problem: Localized
  role: Localized
  decisions: LocalizedList
  stack: string[]
  links: ProjectLink[]
  team?: boolean
  private?: boolean
  featured?: boolean
  /** When true, the card keeps its slot in the grid but hides the name and all details. */
  redacted?: boolean
}

export const projects: Project[] = [
  {
    slug: 'astro-tech-store',
    name: 'AstroTech Store',
    featured: true,
    team: true,
    tagline: {
      es: 'E-commerce full-stack de productos tecnológicos, desplegado y en producción.',
      en: 'Full-stack e-commerce for tech products, deployed and running in production.',
    },
    problem: {
      es: 'Una tienda de tecnología necesita vender en línea: catálogo navegable con filtros y reseñas, carrito con códigos de descuento y un panel de administración para gestionar productos y pedidos.',
      en: 'A tech store needs to sell online: a browsable catalog with filters and reviews, a cart with discount codes, and an admin panel to manage products and orders.',
    },
    role: {
      es: 'Proyecto de equipo. Fui arquitecto y desarrollador, y me encargué de la infraestructura TI para el despliegue en Google Cloud (GCP).',
      en: 'Team project. I was architect and developer, and handled the IT infrastructure to deploy it on Google Cloud (GCP).',
    },
    decisions: {
      es: [
        'Arquitectura MVC con Laravel 12 (PHP 8.2) y control de acceso por roles (cliente/admin).',
        'Tienda localizada en español e inglés.',
        'Contenerización con Docker (Apache + PHP 8.2 + SQLite) y CI/CD con GitHub Actions desplegando a Google Cloud.',
        'Calidad de código con Laravel Pint (PSR-12).',
      ],
      en: [
        'MVC architecture with Laravel 12 (PHP 8.2) and role-based access control (client/admin).',
        'Storefront localized in Spanish and English.',
        'Containerized with Docker (Apache + PHP 8.2 + SQLite) and CI/CD via GitHub Actions deploying to Google Cloud.',
        'Code quality enforced with Laravel Pint (PSR-12).',
      ],
    },
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Bootstrap 5', 'SCSS', 'Docker', 'GitHub Actions'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/astro-tech-store' },
      { type: 'demo', href: 'https://astro-tech-store.onrender.com' },
    ],
  },
  {
    slug: 'theconnection',
    name: 'TheConnection',
    featured: true,
    team: true,
    redacted: true,
    tagline: {
      es: 'App de citas con emparejamiento curado por IA para estudiantes universitarios.',
      en: 'Dating app with AI-curated matches for university students.',
    },
    problem: {
      es: 'Conectar a estudiantes de universidades privadas en Colombia entregando una pareja curada por IA cada semana y llevándolo hasta una cita presencial confirmada.',
      en: 'Connect students at private universities in Colombia by delivering one AI-curated match per week and driving it to a confirmed in-person date.',
    },
    role: {
      es: 'Desarrollo en equipo del MVP (backend NestJS y frontend Next.js).',
      en: 'Team development of the MVP (NestJS backend and Next.js frontend).',
    },
    decisions: {
      es: [
        'Backend con NestJS en módulos (chatbot, matching, notificaciones) y Prisma sobre PostgreSQL.',
        'Frontend con Next.js + React, Tailwind, React Query y validación con Zod.',
        'Emparejamiento asistido por IA con LangChain/OpenAI; autenticación JWT/Passport y almacenamiento en AWS S3.',
        'Desplegado en Vercel.',
      ],
      en: [
        'NestJS backend split into modules (chatbot, matching, notifications) with Prisma over PostgreSQL.',
        'Frontend with Next.js + React, Tailwind, React Query and Zod validation.',
        'AI-assisted matching with LangChain/OpenAI; JWT/Passport auth and AWS S3 storage.',
        'Deployed on Vercel.',
      ],
    },
    stack: ['NestJS', 'Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind', 'LangChain', 'AWS S3'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/theconnection' },
      { type: 'demo', href: 'https://theconnection-two.vercel.app' },
    ],
  },
  {
    slug: 'iot-monitoring-system',
    name: 'IoT Monitoring System',
    featured: true,
    tagline: {
      es: 'Sistema distribuido de monitoreo de sensores IoT en tiempo real.',
      en: 'Distributed real-time IoT sensor monitoring system.',
    },
    problem: {
      es: 'Simular una planta industrial donde múltiples sensores (temperatura, energía, vibración) reportan mediciones a un servidor central, con alertas y un panel para operadores en tiempo real.',
      en: 'Simulate a factory where multiple sensors (temperature, energy, vibration) report measurements to a central server, with alerts and a real-time operator dashboard.',
    },
    role: {
      es: 'Diseño e implementación del sistema distribuido multi-lenguaje.',
      en: 'Design and implementation of the multi-language distributed system.',
    },
    decisions: {
      es: [
        'Servidor central en C con multithreading y sockets TCP para múltiples conexiones concurrentes.',
        'Servicio de autenticación independiente en Python (SQLite) con control de acceso por roles.',
        'Cliente de operador en Java/Spring con dashboard vía WebSocket.',
        'Protocolo de aplicación propio basado en texto y contenerización con Docker Compose.',
      ],
      en: [
        'Central server in C with multithreading and TCP sockets for many concurrent connections.',
        'Standalone authentication service in Python (SQLite) with role-based access control.',
        'Operator client in Java/Spring with a WebSocket-powered dashboard.',
        'Custom text-based application protocol and containerization with Docker Compose.',
      ],
    },
    stack: ['C', 'Python', 'Java', 'Spring Boot', 'WebSocket', 'TCP Sockets', 'Docker'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/iot-monitoring-system' },
      { type: 'demo', href: 'https://iot-monitoring-system-lnqm.onrender.com' },
    ],
  },
  {
    slug: 'startup-success-llm',
    name: 'Startup Success + LLM',
    featured: true,
    team: true,
    tagline: {
      es: 'Predicción de éxito de startups con ML explicable y narrativas generadas por un LLM.',
      en: 'Startup-success prediction with explainable ML and LLM-generated narratives.',
    },
    problem: {
      es: 'Predecir si una startup será adquirida o cerrará a partir de datos de Crunchbase y explicar cada predicción de forma comprensible para un analista de capital de riesgo.',
      en: 'Predict whether a startup will be acquired or shut down from Crunchbase data, and explain each prediction in a way a venture-capital analyst can understand.',
    },
    role: {
      es: 'Proyecto de equipo (Inteligencia Artificial, EAFIT). Aporté al modelado, la explicabilidad y la app.',
      en: 'Team project (Artificial Intelligence, EAFIT). I contributed to modeling, explainability and the app.',
    },
    decisions: {
      es: [
        'Clasificador XGBoost con preprocesamiento (escalado, SMOTE) frente a un baseline de regresión logística.',
        'Explicabilidad con valores SHAP locales y globales (TreeExplainer).',
        'Un LLM (Llama-3.1 vía Groq) convierte los valores SHAP en informes ejecutivos en español con rol de analista VC.',
        'Interfaz interactiva en Streamlit (StartupLens) con cinco pestañas de análisis.',
      ],
      en: [
        'XGBoost classifier with preprocessing (scaling, SMOTE) against a logistic-regression baseline.',
        'Explainability with local and global SHAP values (TreeExplainer).',
        'An LLM (Llama-3.1 via Groq) turns SHAP values into executive reports written as a VC analyst.',
        'Interactive Streamlit interface (StartupLens) with five analysis tabs.',
      ],
    },
    stack: ['Python', 'XGBoost', 'SHAP', 'scikit-learn', 'Streamlit', 'Groq / Llama-3.1', 'pandas'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/startup-success-llm' },
      { type: 'demo', href: 'https://startuplens-success-llm.streamlit.app' },
      { type: 'video', href: 'https://drive.google.com/file/d/1M2IBgvLNv2Kt8kTV9EgoKDL8IiRVX55Z/view' },
    ],
  },
  {
    slug: 'legal-docs-pipeline',
    name: 'Legal Docs Pipeline',
    featured: true,
    tagline: {
      es: 'Pipeline de datos para documentos legales colombianos orientado a RAG.',
      en: 'Data pipeline for Colombian legal documents, aimed at RAG systems.',
    },
    problem: {
      es: 'La normativa colombiana (portal SUIN) no ofrece descarga masiva. Se necesitaba construir a escala un dataset limpio y estructurado de miles de documentos legales para análisis y sistemas RAG.',
      en: "Colombia's legal database (SUIN portal) offers no bulk download. The goal was to build, at scale, a clean and structured dataset of thousands of legal documents for analysis and RAG systems.",
    },
    role: {
      es: 'Autor. Investigación y desarrollo del pipeline completo.',
      en: 'Author. Research and development of the full pipeline.',
    },
    decisions: {
      es: [
        'Web scraping a partir del robots.txt y los sitemaps del portal SUIN para escalar de decenas a miles de documentos.',
        'Limpieza y estructuración de PDF/HTML preservando los metadatos legales.',
        'Métricas de calidad para clasificar y filtrar los documentos.',
        'Preparación del corpus para el entrenamiento de un modelo de lenguaje de dominio (MLM).',
      ],
      en: [
        'Web scraping driven by the SUIN portal robots.txt and sitemaps to scale from dozens to thousands of documents.',
        'Cleaning and structuring PDF/HTML while preserving legal metadata.',
        'Quality metrics to classify and filter documents.',
        'Corpus preparation for training a domain masked-language model (MLM).',
      ],
    },
    stack: ['Python', 'Web Scraping', 'RAG', 'NLP', 'pandas', 'Jupyter'],
    private: true,
    links: [{ type: 'repo', href: 'https://github.com/JuanTrujilloM/Legal-Docs-Pipeline' }],
  },
  {
    slug: 'fileutility-gsea',
    name: 'FileUtility-GSEA',
    featured: true,
    tagline: {
      es: 'Utilidad CLI de compresión y cifrado de archivos con procesamiento concurrente.',
      en: 'CLI utility for file compression and encryption with concurrent processing.',
    },
    problem: {
      es: 'Comprimir, descomprimir, cifrar y descifrar archivos y carpetas de forma segura y eficiente, con registro (journaling) de todas las operaciones.',
      en: 'Compress, decompress, encrypt and decrypt files and folders securely and efficiently, with journaling of every operation.',
    },
    role: {
      es: 'Autor (proyecto de Sistemas Operativos).',
      en: 'Author (Operating Systems course project).',
    },
    decisions: {
      es: [
        'Algoritmos de compresión propios: RLE, LZW y Huffman.',
        'Cifrado Vigenère y AES-128 (CBC), combinables con compresión en una sola pasada.',
        'Thread pool para procesar carpetas con múltiples archivos en paralelo.',
        'Journaling automático de todas las operaciones y validación de complejidad de claves.',
      ],
      en: [
        'Custom compression algorithms: RLE, LZW and Huffman.',
        'Vigenère and AES-128 (CBC) encryption, combinable with compression in a single pass.',
        'Thread pool to process folders with many files in parallel.',
        'Automatic journaling of all operations and password-strength validation.',
      ],
    },
    stack: ['C++', 'Concurrencia', 'Huffman / LZW / RLE', 'AES-128', 'Make'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/FileUtility-GSEA' },
      { type: 'demo', href: 'https://fileutility-gsea.onrender.com' },
    ],
  },
  {
    slug: 'labsoft-mobility',
    name: 'Labsoft Mobility',
    team: true,
    private: true,
    tagline: {
      es: 'Plataforma de gestión de movilidades académicas (proyecto de equipo).',
      en: 'Academic mobility management platform (team project).',
    },
    problem: {
      es: 'Gestionar índices y registros de movilidad con vistas diferenciadas para usuarios y responsables.',
      en: 'Manage mobility indexes and records with distinct views for users and managers.',
    },
    role: {
      es: 'Proyecto colaborativo de Laboratorio de Software; aporte de desarrollo full-stack (Django + Vue).',
      en: 'Collaborative Software Lab project; full-stack development contribution (Django + Vue).',
    },
    decisions: {
      es: [
        'Backend REST con Django y frontend con Vue 3 + Vite.',
        'Despliegue con Docker Compose y Caddy.',
        'Trabajo en equipo con control de versiones y revisiones de código.',
      ],
      en: [
        'REST backend with Django and a Vue 3 + Vite frontend.',
        'Deployment with Docker Compose and Caddy.',
        'Team workflow with version control and code reviews.',
      ],
    },
    stack: ['Django', 'Vue 3', 'Vite', 'Python', 'TypeScript', 'Docker', 'Caddy'],
    links: [],
  },
  {
    slug: 'trainerview',
    name: 'TrainerView',
    team: true,
    tagline: {
      es: 'Simulador de entrevistas con un LLM que genera preguntas y analiza respuestas.',
      en: 'Interview simulator with an LLM that generates questions and analyzes answers.',
    },
    problem: {
      es: 'Practicar entrevistas laborales: un LLM formula preguntas según el interés profesional del usuario y analiza sus respuestas.',
      en: "Practice job interviews: an LLM asks questions based on the user's job interest and analyzes their answers.",
    },
    role: {
      es: 'Proyecto de equipo (repositorio de @Alejoso); contribuí al desarrollo de la aplicación.',
      en: 'Team project (repository by @Alejoso); I contributed to the app development.',
    },
    decisions: {
      es: [
        'Aplicación web con Next.js y TypeScript.',
        'Integración con la API de OpenAI para generar preguntas y evaluar respuestas.',
        'Persistencia de las sesiones de entrevista en MongoDB.',
      ],
      en: [
        'Web application with Next.js and TypeScript.',
        'Integration with the OpenAI API to generate questions and evaluate answers.',
        'Interview sessions persisted in MongoDB.',
      ],
    },
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'OpenAI API'],
    links: [{ type: 'repo', href: 'https://github.com/Alejoso/TrainerView' }],
  },
]
