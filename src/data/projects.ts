/**
 * Portfolio projects. Content is faithful to docs/PERFIL.md and each
 * repository. `role`, `decisions` and `stack` cover only Juan's own work, as
 * shown by the commit history; `problem` and `tagline` describe the project.
 * Company projects name no company, people or internal figures: keep them that way.
 */

export type Localized = { es: string; en: string }
export type LocalizedList = { es: string[]; en: string[] }
export type ProjectLink = { type: 'repo' | 'demo' | 'video'; href: string }

/**
 * Demo media, served from `public/projects/<slug>/`. With `video`, the clip
 * (.webm or .mp4, muted, short and light) loops while on screen and `image` is
 * its poster; with only `image`, it is shown as a still.
 */
export type ProjectMedia = {
  image?: string
  video?: string
  /** Describes what the demo shows, for screen readers. */
  alt: Localized
  /** Gallery stills. Each needs a 320x180 twin named `*.thumb.webp`, as does `image`. */
  shots?: { src: string; alt: Localized }[]
}

export type ProjectGroup = 'inmersion' | 'labsoft'

/** Shared scopes, listed after the standalone projects, in this order. */
export const projectGroups: { id: ProjectGroup; name: Localized; description: Localized; about: Localized }[] = [
  {
    id: 'inmersion',
    name: { es: 'Inmersión empresarial', en: 'Company immersion' },
    description: {
      es: 'Soluciones para un área de Talento Humano, descritas con reserva.',
      en: 'Solutions for a Human Resources department, described with discretion.',
    },
    about: {
      es: 'Durante mi inmersión en una empresa construí soluciones para el día a día del área: autoservicio para los colaboradores, registro digital de capacitaciones y centralización de la información del personal. Se muestran sin demos ni capturas por confidencialidad.',
      en: 'During my company immersion I built solutions for the department’s daily work: self-service for employees, digital training records and centralized staff information. They are shown without demos or screenshots for confidentiality.',
    },
  },
  {
    id: 'labsoft',
    name: { es: 'LabSoft', en: 'LabSoft' },
    description: {
      es: 'Proyectos de un grupo de desarrollo liderado por un profesor de la Universidad EAFIT.',
      en: 'Projects from a professor-led development group at Universidad EAFIT.',
    },
    about: {
      es: 'LabSoft es un grupo de desarrollo, liderado por un profesor, que construye software en equipo para la universidad y su comunidad. He participado en herramientas de gestión de movilidades, tareas y programas de asignaturas, en la parte web de una app de visión por computador para cacao y en una aplicación para presentar en clase.',
      en: 'LabSoft is a professor-led development group that builds software as a team for the university and its community. I have worked on tools to manage academic mobility, tasks and course programs, on the web side of a computer-vision app for cocoa and on an app for presenting in class.',
    },
  },
]

export type Project = {
  slug: string
  /** A plain string when the name is the same in both languages. */
  name: string | Localized
  /** Drawn on the cover while the project has no demo media. */
  icon: string
  /** Projects that belong to a shared scope. */
  group?: ProjectGroup
  tagline: Localized
  problem: Localized
  role: Localized
  decisions: LocalizedList
  stack: string[]
  links: ProjectLink[]
  media?: ProjectMedia
  team?: boolean
  private?: boolean
  featured?: boolean
  /** Built for a company: details are deliberately kept general. */
  company?: boolean
}

export const projects: Project[] = [
  {
    slug: 'astro-tech-store',
    name: 'AstroTech Store',
    icon: 'lucide:shopping-cart',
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
      es: 'Proyecto de equipo. Desarrollé la autenticación, las reseñas, la gestión de pedidos, los códigos de descuento y la administración de usuarios, y me encargué del CI/CD y el despliegue.',
      en: 'Team project. I built authentication, reviews, order management, discount codes and user administration, and handled CI/CD and deployment.',
    },
    decisions: {
      es: [
        'Control de acceso por roles, con políticas que protegen las rutas y las reseñas.',
        'API REST de productos y consumo de la API de un equipo aliado.',
        'CI/CD con GitHub Actions: pruebas, Laravel Pint y escaneo con OWASP ZAP.',
        'Docker con SQLite y despliegue en Google Cloud, con las imágenes en Cloud Storage; demo en Render.',
      ],
      en: [
        'Role-based access control, with policies protecting routes and reviews.',
        'Product REST API, plus consumption of a partner team’s API.',
        'CI/CD with GitHub Actions: tests, Laravel Pint and an OWASP ZAP scan.',
        'Docker with SQLite and deployment on Google Cloud, with images in Cloud Storage; demo on Render.',
      ],
    },
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Bootstrap 5', 'SCSS', 'Docker', 'GitHub Actions', 'Google Cloud'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/astro-tech-store' },
      { type: 'demo', href: 'https://astro-tech-store.onrender.com' },
    ],
    media: {
      image: '/projects/astro-tech-store/cover.webp',
      video: '/projects/astro-tech-store/demo.webm',
      alt: {
        es: 'Recorrido por la tienda: inicio, catálogo con los más vendidos y detalle de un producto con reseñas.',
        en: 'Walkthrough of the store: home, catalog with best sellers and a product page with reviews.',
      },
      shots: [
        {
          src: '/projects/astro-tech-store/shot-1.webp',
          alt: { es: 'Catálogo con filtros', en: 'Catalog with filters' },
        },
        { src: '/projects/astro-tech-store/shot-2.webp', alt: { es: 'Detalle de un producto', en: 'Product page' } },
        { src: '/projects/astro-tech-store/shot-3.webp', alt: { es: 'Reseñas recientes', en: 'Recent reviews' } },
      ],
    },
  },
  {
    slug: 'mourly',
    name: 'Mourly',
    icon: 'lucide:heart',
    featured: true,
    team: true,
    tagline: {
      es: 'App de citas exclusiva para estudiantes de universidades privadas en Colombia.',
      en: 'Exclusive dating app for students at private universities in Colombia.',
    },
    problem: {
      es: 'Conectar a estudiantes con una sola pareja por semana y acompañarlos hasta una cita presencial confirmada.',
      en: 'Give students a single match per week and take it all the way to a confirmed in-person date.',
    },
    role: {
      es: 'Proyecto de equipo. Desarrollé el motor de emparejamiento, la coordinación de la cita y el panel de inicio, y trabajé en la seguridad de acceso, el rendimiento, la integración continua y el despliegue.',
      en: 'Team project. I built the matching engine, date coordination and the home dashboard, and worked on access security, performance, continuous integration and deployment.',
    },
    decisions: {
      es: [
        'Emparejamiento semanal: elegibilidad, puntuación de compatibilidad ponderada y asignación estable de parejas.',
        'Enlace tokenizado en el que cada persona elige horarios y lugares; la cita se crea cuando coinciden.',
        'Inicio de sesión sin contraseña y envío de códigos protegido contra abuso.',
        'Fotos en Google Cloud Storage con URLs firmadas; CI con GitHub Actions y despliegue con Docker y reversión automática.',
      ],
      en: [
        'Weekly matching: eligibility, a weighted compatibility score and stable pair assignment.',
        'Tokenized link where each person picks times and places; the date is created when they overlap.',
        'Passwordless sign-in and code delivery protected against abuse.',
        'Photos in Google Cloud Storage with signed URLs; CI with GitHub Actions and Docker deployment with automatic rollback.',
      ],
    },
    stack: ['NestJS', 'Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'GitHub Actions', 'Google Cloud'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/mourly' },
      { type: 'demo', href: 'https://www.mourly.com/' },
    ],
    media: {
      image: '/projects/mourly/cover.webp',
      video: '/projects/mourly/demo.webm',
      alt: {
        es: 'La página de Mourly y el flujo para cuadrar una cita: tarjeta del match, lugares y horarios, con datos de ejemplo.',
        en: 'Mourly’s landing page and the date-planning flow: match card, venues and time slots, with sample data.',
      },
      shots: [
        { src: '/projects/mourly/shot-1.webp', alt: { es: 'Cómo funciona', en: 'How it works' } },
        {
          src: '/projects/mourly/shot-2.webp',
          alt: { es: 'El match de la semana (datos ficticios)', en: 'This week’s match (made-up data)' },
        },
        { src: '/projects/mourly/shot-3.webp', alt: { es: 'Selección de horarios', en: 'Choosing time slots' } },
      ],
    },
  },
  {
    slug: 'fraud-detection-platform',
    name: { es: 'Plataforma de detección de fraude', en: 'Fraud Detection Platform' },
    icon: 'lucide:shield-alert',
    featured: true,
    team: true,
    tagline: {
      es: 'Detección de fraude con tarjetas en tiempo real y analítica sobre un data lake en AWS.',
      en: 'Real-time card-fraud detection and analytics on an AWS data lake.',
    },
    problem: {
      es: 'Una cooperativa ficticia que autoriza compras con tarjeta necesita detectar ataques de prueba de tarjetas al instante y entender cómo se comporta el fraude.',
      en: 'A fictional credit union that authorizes card purchases needs to catch card-testing attacks instantly and understand how fraud behaves.',
    },
    role: {
      es: 'Proyecto de equipo (Sistemas Intensivos en Datos). Desarrollé la app transaccional, la detección en streaming, la ingesta batch, el modelo analítico y la página OLAP.',
      en: 'Team project (Data-Intensive Systems). I built the transactional app, streaming detection, batch ingestion, the analytical model and the OLAP page.',
    },
    decisions: {
      es: [
        'App transaccional en Django REST y Vue 3 sobre PostgreSQL, que emite un log de eventos de negocio.',
        'Detección con Flink SQL sobre eventos de Kafka, en ventanas de 5 minutos, con alertas que vuelven a la app.',
        'Ingesta incremental y zona curada con AWS Glue y Step Functions, sobre un data lake en S3.',
        'Modelo estrella y cubos en Athena, publicados en una página OLAP estática.',
      ],
      en: [
        'Transactional app in Django REST and Vue 3 over PostgreSQL, emitting a business event log.',
        'Detection with Flink SQL over Kafka events, on 5-minute windows, with alerts sent back to the app.',
        'Incremental ingestion and curated zone with AWS Glue and Step Functions, on an S3 data lake.',
        'Star schema and cubes in Athena, published on a static OLAP page.',
      ],
    },
    stack: ['Django', 'Vue 3', 'PostgreSQL', 'Kafka', 'Flink', 'AWS Glue', 'Athena', 'S3', 'Docker'],
    links: [{ type: 'repo', href: 'https://github.com/JuanTrujilloM/fraud-detection-platform' }],
    media: {
      image: '/projects/fraud-detection-platform/cover.webp',
      video: '/projects/fraud-detection-platform/demo.webm',
      alt: {
        es: 'Tablero analítico de fraude sobre autorizaciones sintéticas y la consola del analista revisando una alerta.',
        en: 'Fraud analytics dashboard over synthetic authorizations and the analyst console reviewing an alert.',
      },
      shots: [
        {
          src: '/projects/fraud-detection-platform/shot-1.webp',
          alt: { es: 'Alertas pendientes de revisión', en: 'Alerts waiting for review' },
        },
        {
          src: '/projects/fraud-detection-platform/shot-2.webp',
          alt: { es: 'Detalle de una alerta (datos sintéticos)', en: 'Alert detail (synthetic data)' },
        },
        {
          src: '/projects/fraud-detection-platform/shot-3.webp',
          alt: { es: 'Reclamos de asociados (datos sintéticos)', en: 'Member claims (synthetic data)' },
        },
      ],
    },
  },
  {
    slug: 'final-project-nn-dl',
    name: 'AlertaNexo',
    icon: 'lucide:siren',
    featured: true,
    team: true,
    tagline: {
      es: 'Clasificación de tweets humanitarios durante desastres naturales con deep learning.',
      en: 'Deep-learning classification of humanitarian tweets during natural disasters.',
    },
    problem: {
      es: 'Durante un desastre se publican miles de mensajes por minuto: hay que separar las solicitudes de ayuda y los daños del ruido, a tiempo.',
      en: 'During a disaster thousands of messages are posted per minute: help requests and damage reports must be separated from noise in time.',
    },
    role: {
      es: 'Proyecto de equipo (Redes Neuronales y Aprendizaje Profundo, EAFIT). Preparé los datos y el protocolo experimental, entrené y evalué los modelos de las dos primeras etapas y construí la app de demostración y su despliegue.',
      en: 'Team project (Neural Networks and Deep Learning, EAFIT). I prepared the data and the experimental protocol, trained and evaluated the models of the first two stages, and built and deployed the demo app.',
    },
    decisions: {
      es: [
        'Pipeline de datos sobre HumAID (cerca de 77 mil tweets), reservando desastres completos para medir generalización.',
        'BiLSTM con GloVe frente a fine-tuning de Transformers: XLM-R large logra F1-macro 0,74 en el test en inglés.',
        'Traducción de HumAID al español y un conjunto externo colombiano para evaluar.',
        'App en FastAPI y React con clasificación en tiempo real (Server-Sent Events) y despliegue en Hugging Face Spaces.',
      ],
      en: [
        'Data pipeline over HumAID (about 77k tweets), holding out whole disasters to measure generalization.',
        'GloVe BiLSTM against fine-tuned Transformers: XLM-R large reaches 0.74 macro-F1 on the English test set.',
        'HumAID translated into Spanish and an external Colombian set for evaluation.',
        'FastAPI and React app with real-time classification (Server-Sent Events), deployed to Hugging Face Spaces.',
      ],
    },
    stack: ['Python', 'PyTorch', 'Transformers', 'XLM-R', 'FastAPI', 'React', 'Docker'],
    links: [{ type: 'repo', href: 'https://github.com/JuanTrujilloM/final-project-NN-DL' }],
    media: {
      image: '/projects/final-project-nn-dl/cover.webp',
      video: '/projects/final-project-nn-dl/demo.webm',
      alt: {
        es: 'AlertaNexo clasificando en vivo publicaciones de ejemplo sobre un desastre y la comparación de resultados de los modelos.',
        en: 'AlertaNexo classifying sample disaster posts live, followed by the comparison of model results.',
      },
      shots: [
        {
          src: '/projects/final-project-nn-dl/shot-1.webp',
          alt: { es: 'Publicación de un reporte', en: 'Posting a report' },
        },
        {
          src: '/projects/final-project-nn-dl/shot-2.webp',
          alt: { es: 'Reportes organizados por categoría', en: 'Reports organized by category' },
        },
        {
          src: '/projects/final-project-nn-dl/shot-3.webp',
          alt: { es: 'Comparación de modelos', en: 'Model comparison' },
        },
      ],
    },
  },
  {
    slug: 'startup-success-llm',
    name: 'Startup Success + LLM',
    icon: 'lucide:chart-line',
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
      es: 'Proyecto de equipo (Inteligencia Artificial, EAFIT). Mi parte fue el análisis exploratorio, la preparación de los datos y el despliegue de la app.',
      en: 'Team project (Artificial Intelligence, EAFIT). My part was the exploratory analysis, data preparation and the app deployment.',
    },
    decisions: {
      es: [
        'Análisis exploratorio: desbalance de clases (65 % adquiridas, 35 % cerradas), sectores, financiación y correlaciones.',
        'Limpieza, tratamiento de nulos, partición estratificada y escalado.',
        'Balanceo con SMOTE solo en entrenamiento; la prueba conserva la distribución real.',
        'Preparación del despliegue de la app en Streamlit.',
      ],
      en: [
        'Exploratory analysis: class imbalance (65% acquired, 35% closed), sectors, funding and correlations.',
        'Cleaning, missing-value handling, stratified split and scaling.',
        'SMOTE balancing on the training set only; the test set keeps the real distribution.',
        'Prepared the Streamlit app for deployment.',
      ],
    },
    stack: ['Python', 'pandas', 'scikit-learn', 'imbalanced-learn', 'Matplotlib', 'Seaborn', 'Streamlit'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/startup-success-llm' },
      { type: 'demo', href: 'https://startuplens-success-llm.streamlit.app' },
      { type: 'video', href: 'https://drive.google.com/file/d/1M2IBgvLNv2Kt8kTV9EgoKDL8IiRVX55Z/view' },
    ],
    media: {
      image: '/projects/startup-success-llm/cover.webp',
      video: '/projects/startup-success-llm/demo.webm',
      alt: {
        es: 'StartupLens evaluando una startup generada: probabilidad de éxito, explicación SHAP y métricas del modelo.',
        en: 'StartupLens scoring a generated startup: success probability, SHAP explanation and model metrics.',
      },
      shots: [
        {
          src: '/projects/startup-success-llm/shot-1.webp',
          alt: { es: 'Factores que explican la predicción', en: 'Factors behind the prediction' },
        },
        { src: '/projects/startup-success-llm/shot-2.webp', alt: { es: 'Veredicto del modelo', en: 'Model verdict' } },
        {
          src: '/projects/startup-success-llm/shot-3.webp',
          alt: { es: 'Métricas e importancia de variables', en: 'Metrics and feature importance' },
        },
      ],
    },
  },
  {
    slug: 'iot-monitoring-system',
    name: 'IoT Monitoring System',
    icon: 'lucide:radio',
    featured: true,
    team: true,
    tagline: {
      es: 'Sistema distribuido de monitoreo de sensores IoT en tiempo real.',
      en: 'Distributed real-time IoT sensor monitoring system.',
    },
    problem: {
      es: 'Simular una planta industrial donde múltiples sensores (temperatura, energía, vibración) reportan mediciones a un servidor central, con alertas y un panel para operadores en tiempo real.',
      en: 'Simulate a factory where multiple sensors (temperature, energy, vibration) report measurements to a central server, with alerts and a real-time operator dashboard.',
    },
    role: {
      es: 'Proyecto de equipo. Monté la estructura del proyecto, programé los sensores y la versión web del cliente del operador, y me encargué del despliegue.',
      en: 'Team project. I set up the project structure, wrote the sensors and the web version of the operator client, and handled deployment.',
    },
    decisions: {
      es: [
        'Sensores simulados en Python con reconexión automática.',
        'Cliente del operador migrado de Swing a una app web en Spring Boot con WebSocket.',
        'Alertas difundidas en tiempo real, con distribuciones propias por sensor.',
        'Guía de despliegue en AWS y una demo en un solo contenedor.',
      ],
      en: [
        'Simulated sensors in Python with automatic reconnection.',
        'Operator client migrated from Swing to a Spring Boot web app with WebSocket.',
        'Alerts broadcast in real time, with a distribution per sensor.',
        'AWS deployment guide and a single-container demo.',
      ],
    },
    stack: ['Python', 'Java', 'Spring Boot', 'WebSocket', 'C', 'Docker', 'AWS'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/iot-monitoring-system' },
      { type: 'demo', href: 'https://iot-monitoring-system-lnqm.onrender.com' },
    ],
    media: {
      image: '/projects/iot-monitoring-system/cover.webp',
      video: '/projects/iot-monitoring-system/demo.webm',
      alt: {
        es: 'Ingreso al panel de monitoreo y lecturas en vivo de sensores simulados con sus alertas.',
        en: 'Signing in to the monitoring dashboard and live readings from simulated sensors with their alerts.',
      },
      shots: [
        {
          src: '/projects/iot-monitoring-system/shot-1.webp',
          alt: { es: 'Alertas en tiempo real', en: 'Real-time alerts' },
        },
        {
          src: '/projects/iot-monitoring-system/shot-2.webp',
          alt: { es: 'Acceso de operadores', en: 'Operator sign-in' },
        },
      ],
    },
  },
  {
    slug: 'cerebro-helsinki',
    name: 'Cerebro Helsinki',
    icon: 'lucide:map',
    team: true,
    tagline: {
      es: 'Inteligencia urbana y gemelo digital del área metropolitana de Helsinki.',
      en: 'Urban intelligence and digital twin for the Helsinki metropolitan area.',
    },
    problem: {
      es: 'Reunir datos urbanos oficiales de cuatro municipios en un mapa confiable, sin inventar indicadores cuando faltan datos.',
      en: 'Bring official urban data from four municipalities into one trustworthy map, never inventing indicators when data is missing.',
    },
    role: {
      es: 'Proyecto de equipo. Mi parte fue la capa de datos: el catálogo y el diccionario de fuentes, y la integración de nuevas fuentes en la app.',
      en: 'Team project. My part was the data layer: the source catalogue and data dictionary, and the integration of new sources into the app.',
    },
    decisions: {
      es: [
        'Catálogo de fuentes abiertas, probadas con scripts, y diccionario de datos.',
        'ETL en Python para seis fuentes: alquiler, educación, empresas, nacionalidad, salarios y uso del suelo.',
        'Cuatro fuentes en vivo (aire, tráfico, trenes y clima) servidas desde funciones de API.',
        'El vacío de datos sobre innovación se declara en la interfaz como una limitación.',
      ],
      en: [
        'Catalogue of open sources, probed with scripts, and a data dictionary.',
        'Python ETL for six sources: rents, education, companies, nationality, earnings and land cover.',
        'Four live feeds (air, road traffic, trains and weather) served from API functions.',
        'The gap in innovation data is stated in the interface as a limitation.',
      ],
    },
    stack: ['Python', 'JavaScript', 'React', 'Vercel Functions', 'GeoJSON'],
    links: [
      { type: 'repo', href: 'https://github.com/SSloan07/Cerebro-Helsinki' },
      { type: 'demo', href: 'https://cerebrohelsinki.vercel.app' },
    ],
    media: {
      image: '/projects/cerebro-helsinki/cover.webp',
      video: '/projects/cerebro-helsinki/demo.webm',
      alt: {
        es: 'La biblioteca de Cerebro Helsinki: se abre el libro Habitar y se explora el mapa de ingresos por zona en 3D y el transporte.',
        en: 'The Cerebro Helsinki library: opening the Living book and exploring the 3D income map by area and public transport.',
      },
      shots: [
        {
          src: '/projects/cerebro-helsinki/shot-1.webp',
          alt: { es: 'Presentación del capítulo «Habitar»', en: 'Intro to the “Habitar” chapter' },
        },
        {
          src: '/projects/cerebro-helsinki/shot-2.webp',
          alt: { es: 'Mapa 3D de ingresos por zona', en: '3D map of income by area' },
        },
        {
          src: '/projects/cerebro-helsinki/shot-3.webp',
          alt: { es: 'Puntos de transporte público', en: 'Public transport stops' },
        },
      ],
    },
  },
  {
    slug: 'legal-docs-pipeline',
    name: 'Legal Docs Pipeline',
    icon: 'lucide:scale',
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
    icon: 'lucide:file-archive',
    featured: true,
    team: true,
    tagline: {
      es: 'Utilidad CLI de compresión y cifrado de archivos con procesamiento concurrente.',
      en: 'CLI utility for file compression and encryption with concurrent processing.',
    },
    problem: {
      es: 'Comprimir, descomprimir, cifrar y descifrar archivos y carpetas de forma segura y eficiente, con registro (journaling) de todas las operaciones.',
      en: 'Compress, decompress, encrypt and decrypt files and folders securely and efficiently, with journaling of every operation.',
    },
    role: {
      es: 'Proyecto de equipo (Sistemas Operativos). Construí la base del programa, la compresión, el cifrado Vigenère, el registro de operaciones y la demo web.',
      en: 'Team project (Operating Systems). I built the program’s foundation, compression, Vigenère encryption, the operation journal and the web demo.',
    },
    decisions: {
      es: [
        'Algoritmos de compresión propios: RLE, LZW y Huffman.',
        'Manejo de archivos con llamadas al sistema y procesamiento de carpetas completas.',
        'Validación de claves y corrección de un fallo del cifrado AES que corrompía archivos.',
        'Journaling de las operaciones y demo web con FastAPI y Docker.',
      ],
      en: [
        'Custom compression algorithms: RLE, LZW and Huffman.',
        'File handling through system calls, including whole folders.',
        'Key validation, and a fix for an AES encryption bug that corrupted files.',
        'Operation journaling, plus a web demo with FastAPI and Docker.',
      ],
    },
    stack: ['C++', 'System calls', 'Huffman / LZW / RLE', 'Vigenère', 'Make', 'FastAPI', 'Docker'],
    links: [
      { type: 'repo', href: 'https://github.com/JuanTrujilloM/FileUtility-GSEA' },
      { type: 'demo', href: 'https://fileutility-gsea.onrender.com' },
    ],
    media: {
      image: '/projects/fileutility-gsea/cover.webp',
      video: '/projects/fileutility-gsea/demo.webm',
      alt: {
        es: 'FileUtility comprimiendo y cifrando un archivo de ejemplo.',
        en: 'FileUtility compressing and encrypting a sample file.',
      },
    },
  },
  {
    slug: 'asistente-talento-humano',
    name: { es: 'Asistente virtual de Talento Humano', en: 'HR Virtual Assistant' },
    icon: 'lucide:bot',
    group: 'inmersion',
    company: true,
    tagline: {
      es: 'Chatbot de autoservicio para resolver consultas frecuentes de los colaboradores.',
      en: 'Self-service chatbot that answers employees’ frequent questions.',
    },
    problem: {
      es: 'Facilitar el acceso a información y documentos de uso frecuente sin depender de atención manual.',
      en: 'Make frequently needed information and documents available without relying on manual support.',
    },
    role: {
      es: 'Diseño y desarrollo del asistente durante mi inmersión empresarial.',
      en: 'Designed and built the assistant during my company immersion.',
    },
    decisions: {
      es: [
        'Conversación guiada por menús, pensada para usuarios no técnicos.',
        'Publicado como chat web de fácil acceso.',
        'Documentación técnica y registro de decisiones para su traspaso.',
      ],
      en: [
        'Menu-guided conversation designed for non-technical users.',
        'Published as an easy-to-reach web chat.',
        'Technical documentation and decision records for handover.',
      ],
    },
    stack: ['Botpress', 'Webchat'],
    links: [],
  },
  {
    slug: 'actas-capacitacion',
    name: { es: 'Digitalización de actas de capacitación', en: 'Training Records Digitization' },
    icon: 'lucide:clipboard-pen',
    group: 'inmersion',
    company: true,
    tagline: {
      es: 'Aplicación que reemplaza un formato en papel para registrar capacitaciones.',
      en: 'App that replaces a paper form for recording training sessions.',
    },
    problem: {
      es: 'Registrar capacitaciones en papel dificulta consultar la información y hacerle seguimiento.',
      en: 'Recording training on paper makes the information hard to look up and follow up.',
    },
    role: {
      es: 'Diseño e implementación de la aplicación durante mi inmersión empresarial.',
      en: 'Designed and implemented the app during my company immersion.',
    },
    decisions: {
      es: [
        'Modelo de datos relacional a partir del formato original.',
        'Registro digital de asistentes y firmas.',
        'Tablero de seguimiento y documentación para el traspaso.',
      ],
      en: [
        'Relational data model derived from the original form.',
        'Digital capture of attendees and signatures.',
        'Follow-up dashboard and handover documentation.',
      ],
    },
    stack: ['AppSheet', 'Google Sheets', 'Google Drive'],
    links: [],
  },
  {
    slug: 'informacion-empleados',
    name: { es: 'Centralización de información de empleados', en: 'Employee Information Hub' },
    icon: 'lucide:users',
    group: 'inmersion',
    company: true,
    tagline: {
      es: 'Plataforma web interna que reúne la información del personal en un solo lugar.',
      en: 'Internal web platform that brings staff information together in one place.',
    },
    problem: {
      es: 'Gestionar la información del personal en hojas de cálculo complica mantenerla consistente y controlar quién la ve.',
      en: 'Managing staff information in spreadsheets makes it hard to keep consistent and to control who sees it.',
    },
    role: {
      es: 'Desarrollo del sistema durante mi inmersión empresarial.',
      en: 'Developed the system during my company immersion.',
    },
    decisions: {
      es: [
        'API en Django REST Framework y frontend en Vue 3 con TypeScript.',
        'Acceso según el perfil de cada usuario.',
        'Trazabilidad de cambios y documentación de las decisiones técnicas.',
      ],
      en: [
        'Django REST Framework API and a Vue 3 + TypeScript frontend.',
        'Access based on each user’s profile.',
        'Change history and documented technical decisions.',
      ],
    },
    stack: ['Django', 'Vue 3', 'TypeScript', 'SQL Server'],
    links: [],
  },
  {
    slug: 'labsoft-mobility',
    name: 'Labsoft Mobility',
    icon: 'lucide:plane',
    group: 'labsoft',
    team: true,
    private: true,
    tagline: {
      es: 'Plataforma de gestión de movilidades académicas y sus presupuestos.',
      en: 'Platform to manage academic mobility and its budgets.',
    },
    problem: {
      es: 'Gestionar solicitudes de movilidad y presupuestos con vistas y permisos distintos según el rol.',
      en: 'Manage mobility requests and budgets with different views and permissions per role.',
    },
    role: {
      es: 'Proyecto de Laboratorio de Software. Desarrollé el rol que procesa los presupuestos aprobados, cinco tipos nuevos de presupuesto y la exportación de movilidades a Excel.',
      en: 'Software Lab project. I built the role that processes approved budgets, five new budget types and the Excel export of mobilities.',
    },
    decisions: {
      es: [
        'Modelo padre de presupuestos con herencia multitabla en Django.',
        'Tiquetes aéreos, traslados, transporte urbano, alojamiento y alimentación: modelos, validaciones, API y formularios en Vue.',
        'Módulo para procesar presupuestos aprobados, que quedan bloqueados una vez procesados.',
        'Exportación de movilidades a Excel desde el panel de administración.',
      ],
      en: [
        'Parent budget model with multi-table inheritance in Django.',
        'Flight tickets, transfers, city transport, accommodation and food: models, validation, API and Vue forms.',
        'Module to process approved budgets, which are locked once processed.',
        'Mobility export to Excel from the admin panel.',
      ],
    },
    stack: ['Django', 'DRF', 'Vue 3', 'TypeScript'],
    links: [],
  },
  {
    slug: 'labsoft-cacao',
    name: 'LabSoft Cacao',
    icon: 'lucide:sprout',
    group: 'labsoft',
    team: true,
    private: true,
    tagline: {
      es: 'App web instalable que revisa la salud del cacao con visión por computador, incluso sin internet.',
      en: 'Installable web app that checks cocoa health with computer vision, even offline.',
    },
    problem: {
      es: 'Detectar signos de enfermedad en el cacao directamente en campo, donde no siempre hay conexión.',
      en: 'Spot signs of disease in cocoa right in the field, where there is not always a connection.',
    },
    role: {
      es: 'Proyecto de Laboratorio de Software. Trabajé únicamente en la parte web, no en el modelo de detección.',
      en: 'Software Lab project. I worked only on the web side, not on the detection model.',
    },
    decisions: {
      es: [
        'Backend en Django REST Framework que guarda cada inspección y sus detecciones.',
        'La app web envía cada inspección al backend y avisa si no se pudo guardar.',
        'Ubicación de cada foto tomada del GPS o de sus metadatos, con el nombre del lugar.',
        'Interfaz de la aplicación en español.',
      ],
      en: [
        'Django REST Framework backend storing each inspection and its detections.',
        'The web app sends each inspection to the backend and says when it could not be saved.',
        'Photo location from GPS or from the image metadata, with the place name.',
        'Spanish application interface.',
      ],
    },
    stack: ['Vue', 'PWA', 'Django', 'DRF'],
    links: [],
    media: {
      image: '/projects/labsoft-cacao/cover.webp',
      video: '/projects/labsoft-cacao/demo.webm',
      alt: {
        es: 'La app detectando mazorcas de cacao en una foto e indicando su estado.',
        en: 'The app detecting cocoa pods in a photo and reporting their condition.',
      },
      shots: [
        { src: '/projects/labsoft-cacao/shot-1.webp', alt: { es: 'Pantalla de inicio', en: 'Home screen' } },
        { src: '/projects/labsoft-cacao/shot-2.webp', alt: { es: 'Resultado del análisis', en: 'Analysis results' } },
      ],
    },
  },
  {
    slug: 'labsoft-taskboard',
    name: 'LabSoft TaskBoard',
    icon: 'lucide:list-checks',
    group: 'labsoft',
    team: true,
    private: true,
    tagline: {
      es: 'Gestión de proyectos, integrantes y tareas del laboratorio de software.',
      en: 'Project, member and task management for the software lab.',
    },
    problem: {
      es: 'Organizar el trabajo del laboratorio y mostrar lo que entrega cada semestre.',
      en: 'Organize the lab’s work and show what it delivers each semester.',
    },
    role: {
      es: 'Proyecto de Laboratorio de Software. Construí la base de la aplicación: backend, autenticación, modelo de datos, pantallas de gestión y archivos de despliegue.',
      en: 'Software Lab project. I built the application’s foundation: backend, authentication, data model, management screens and deployment files.',
    },
    decisions: {
      es: [
        'API en Django REST Framework con semestres, participaciones, proyectos y tareas.',
        'Pantallas en Vue 3 con TypeScript para proyectos, tareas, semestres y usuarios.',
        'Autenticación con JWT, rutas protegidas y manejo de sesión.',
        'Despliegue con Docker y Caddy.',
      ],
      en: [
        'Django REST Framework API with semesters, participations, projects and tasks.',
        'Vue 3 + TypeScript screens for projects, tasks, semesters and users.',
        'JWT authentication, guarded routes and session handling.',
        'Deployment with Docker and Caddy.',
      ],
    },
    stack: ['Django', 'DRF', 'Vue 3', 'TypeScript', 'JWT', 'Docker', 'Caddy'],
    links: [],
    media: {
      image: '/projects/labsoft-taskboard/cover.webp',
      video: '/projects/labsoft-taskboard/demo.webm',
      alt: {
        es: 'TaskBoard: resumen del laboratorio, tablero de tareas, proyectos y usuarios, con datos de ejemplo.',
        en: 'TaskBoard: lab overview, task board, projects and users, with sample data.',
      },
      shots: [
        { src: '/projects/labsoft-taskboard/shot-1.webp', alt: { es: 'Resumen del laboratorio', en: 'Lab overview' } },
        { src: '/projects/labsoft-taskboard/shot-2.webp', alt: { es: 'Proyectos', en: 'Projects' } },
        {
          src: '/projects/labsoft-taskboard/shot-3.webp',
          alt: { es: 'Usuarios (datos ficticios)', en: 'Users (made-up data)' },
        },
      ],
    },
  },
  {
    slug: 'labsoft-presenter',
    name: 'LabSoft Presenter',
    icon: 'lucide:presentation',
    group: 'labsoft',
    team: true,
    tagline: {
      es: 'Aplicación de escritorio para resaltar, ampliar y escribir sobre una presentación.',
      en: 'Desktop app to highlight, zoom and draw over a presentation.',
    },
    problem: {
      es: 'Dar clases y charlas requiere señalar y anotar sobre cualquier pantalla sin salir de las diapositivas.',
      en: 'Teaching and talks call for pointing and annotating on any screen without leaving the slides.',
    },
    role: {
      es: 'Proyecto de Laboratorio de Software. Mi parte fue llevar la aplicación a Windows y Linux y preparar las descargas.',
      en: 'Software Lab project. My part was bringing the app to Windows and Linux and preparing the downloads.',
    },
    decisions: {
      es: [
        'Atajos globales adaptados a los códigos de teclado de cada sistema.',
        'Manejo de ventanas en Windows y Linux (X11): la barra queda encima y la capa recibe o deja pasar los clics según el modo.',
        'Empaquetado con PyInstaller para Windows, Linux (un solo archivo) y macOS (dmg).',
      ],
      en: [
        'Global shortcuts adapted to each system’s key codes.',
        'Window handling on Windows and Linux (X11): the toolbar stays on top and the overlay takes or passes clicks depending on the mode.',
        'PyInstaller packaging for Windows, Linux (single file) and macOS (dmg).',
      ],
    },
    stack: ['Python', 'PyQt6', 'PyInstaller', 'X11'],
    links: [{ type: 'repo', href: 'https://github.com/JuanTrujilloM/labsoft-presenter/tree/development' }],
    media: {
      image: '/projects/labsoft-presenter/cover.webp',
      video: '/projects/labsoft-presenter/demo.webm',
      alt: {
        es: 'Presenter sobre una diapositiva de ejemplo: resaltado, dibujo, láser, zoom y sorteo de estudiantes.',
        en: 'Presenter over a sample slide: spotlight, drawing, laser, zoom and random student picker.',
      },
      shots: [
        {
          src: '/projects/labsoft-presenter/shot-1.webp',
          alt: { es: 'Foco sobre la diapositiva', en: 'Spotlight on the slide' },
        },
        { src: '/projects/labsoft-presenter/shot-2.webp', alt: { es: 'Puntero láser', en: 'Laser pointer' } },
        {
          src: '/projects/labsoft-presenter/shot-3.webp',
          alt: { es: 'Elección de un estudiante al azar', en: 'Picking a random student' },
        },
      ],
    },
  },
  {
    slug: 'labsoft-courseprogram',
    name: { es: 'Programas de asignaturas', en: 'Course Programs' },
    icon: 'lucide:book-open',
    group: 'labsoft',
    team: true,
    private: true,
    tagline: {
      es: 'Buscador y consulta de programas de asignaturas de la universidad.',
      en: 'Search and browse the university’s course programs.',
    },
    problem: {
      es: 'Encontrar rápidamente el programa más reciente de cada materia.',
      en: 'Quickly find the latest program for every course.',
    },
    role: {
      es: 'Proyecto de Laboratorio de Software. Desarrollé el modelo de cursos y programas, la API de listado, la pantalla de búsqueda y la carga masiva desde el administrador.',
      en: 'Software Lab project. I built the course and program model, the listing API, the search screen and the bulk upload in the admin.',
    },
    decisions: {
      es: [
        'Modelos y serializadores de cursos y programas en Django REST Framework.',
        'Búsqueda en Vue 3 que muestra cada curso con su programa más reciente.',
        'Carga masiva de cursos por CSV y de programas con un ZIP de PDF, omitiendo repetidos y con un reporte de importación.',
      ],
      en: [
        'Course and course-program models and serializers in Django REST Framework.',
        'Vue 3 search showing each course with its most recent program.',
        'Bulk upload of courses from CSV and programs from a ZIP of PDFs, skipping duplicates and reporting the import.',
      ],
    },
    stack: ['Django', 'DRF', 'Vue 3', 'TypeScript'],
    links: [],
    media: {
      image: '/projects/labsoft-courseprogram/cover.webp',
      video: '/projects/labsoft-courseprogram/demo.webm',
      alt: {
        es: 'Búsqueda de programas de asignatura y listado por programa académico, con datos de ejemplo.',
        en: 'Searching course syllabi and listing them by academic program, with sample data.',
      },
      shots: [
        {
          src: '/projects/labsoft-courseprogram/shot-1.webp',
          alt: { es: 'Listado de programas', en: 'List of degree programs' },
        },
        {
          src: '/projects/labsoft-courseprogram/shot-2.webp',
          alt: { es: 'Asignaturas de un programa', en: 'Courses of a program' },
        },
      ],
    },
  },
]
