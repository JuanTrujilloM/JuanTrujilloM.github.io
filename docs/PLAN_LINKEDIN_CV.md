# Plan final — CV maestro y LinkedIn alineados al portafolio

> Fuentes revisadas el 2026-12-09: perfil de LinkedIn (todas las secciones), el portafolio (`src/data/*.ts`, `src/i18n/ui.ts`), `CV_v3.tex` y las 4 versiones en PDF de `~/Downloads`.
> Perfil objetivo: **Datos + IA + Desarrollo de software, con un toque de ciberseguridad.**
> Nada se aplica sin tu aprobación. LinkedIn se edita sección por sección por la extensión de Chrome; te muestro cada texto antes de guardarlo.

---

## 1. Las 4 versiones del CV, comparadas

| | **A.** `Hoja_de_Vida…-2.pdf` | **B.** `CV_Actualizado-2.pdf` | **C.** `…_CV.pdf` (= `CV_v3.tex`) | **D.** `…_CV_C.pdf` |
|---|---|---|---|---|
| Enfoque | General (web + datos) | Datos + IA | Datos + IA | Ciberseguridad |
| Páginas | 2 | 2 | 2 | **1** |
| Zupi Fintech | ✅ | ❌ | ❌ | ❌ |
| LabSoft | ❌ | ✅ | ✅ | ✅ (parcial) |
| Fin de Forjas | **Ago 2026** | **Dic 2026** | **Oct 2026** | **Oct 2026** |
| Proyectos AWS | ❌ | ✅ | ✅ (mejor redactados) | ❌ |
| Seguridad | ❌ | ❌ | ❌ | RootMe, Packet Tracer, cursos |
| Cursos relevantes | ❌ | ❌ | ✅ | ✅ (solo seguridad) |
| QuoteAndBuild / MusicStore | ✅ | ✅ | ✅ | ❌ |

**Qué rescato de cada una para la versión final**
- **C** es la mejor base: perfil de datos/IA, proyectos de AWS con viñetas y habilidades bien agrupadas. Está compilada en LaTeX con texto legible para ATS.
- **D** aporta lo único que hay de seguridad: los cursos de Ciberseguridad y Telemática, los retos web de RootMe con Burp Suite y la red en Packet Tracer.
- **A** no aporta nada: Zupi Fintech queda fuera por decisión tuya.
- **B** no aporta nada que no esté en C.

**Qué no debe pasar a la versión final**
- En D: "muchas ganas de aprender a la velocidad de un cohete" (aparece **3 veces**), "Aún no tengo experiencia" y "Sin experiencia profesional con ellas". Son frases que te descartan solas: un reclutador lee *"no sé hacer esto"*. La versión final dice lo que sí hiciste, sin disculparse.
- Nombres y códigos internos de Forjas ("SIGTH", "GH-FO-02", "Forja Talento"). El portafolio los evita a propósito y el CV debe hacer lo mismo.
- QuoteAndBuild (sin repositorio) y MusicStore (stack equivocado). TechStore pasa a llamarse **AstroTech Store**.
- Descripciones desactualizadas: AlertaNexo y la plataforma de fraude aparecen como *propuesta o diseño*, cuando el portafolio muestra lo que ya construiste.
- "Estudiante de sexto semestre" (cambia cada 6 meses; mejor "graduación esperada 2028"), la URL vieja de LinkedIn y las herramientas de relleno (VS Code, Cursor, RStudio, macOS).

**Fechas en conflicto:** Forjas termina en ago, oct o dic 2026 según la versión. Inicio confirmado: abril de 2026 (S.A.S.).

---

## 2. Decisiones tomadas (2026-12-10)

| # | Decisión |
|---|---|
| Formato | **CV maestro de 2 páginas**, en español y en inglés. Uno solo para todo: la seguridad entra como sección fija, sin interruptor ni versiones aparte. |
| A | LinkedIn sigue **en inglés**. |
| B | **Zupi Fintech no aparece** ni en el CV ni en LinkedIn. |
| C | Forjas Bolívar **S.A.S.**, inicio en **abril de 2026** (en LinkedIn se corrige marzo → abril). |
| D | **TrainerView se elimina** del CV y de LinkedIn. |
| E | Los proyectos de AWS no tienen repositorio público y **no se añaden al portafolio**. Van en el CV y en LinkedIn sin enlace. |
| F | **Nmap y Wireshark se mantienen.** Se añade tu participación en el **semillero de ciberseguridad**. |
| G | **LLM Distillation + RAG y Legal Docs Pipeline se unen** en un solo proyecto, con tu parte (el pipeline de datos) explícita. |

Archivos que crearé, sin tocar los anteriores: `~/Desktop/Documents/Trabajo/CV_final_es.tex` y `CV_final_en.tex`, con la misma plantilla de `CV_v3.tex`, legible para ATS. Se compilan en Overleaf como hasta ahora.

---

## 3. CV maestro — texto propuesto (ES, 2 páginas)

> Todo sale del portafolio o de tus CV anteriores. Los corchetes son datos pendientes (§9).

**Juan Esteban Trujillo Montes**
juantru2211@gmail.com · +57 305 293 60 80 · Medellín, Colombia
linkedin.com/in/juan-esteban-trujillo-montes · github.com/JuanTrujilloM · juantrujillom.github.io

### Perfil
Estudiante de Ingeniería de Sistemas en la Universidad EAFIT (PCA 4.54/5.0), con líneas de profundización en Ingeniería de Datos e Inteligencia Artificial. Construyo plataformas de datos en AWS (ingesta batch y por streaming, data lakes por zonas, Spark y Kafka) y modelos de NLP y deep learning, y los llevo a producción como software (Django, Vue, Docker, CI/CD) con criterio de seguridad: control de acceso, autenticación y pruebas de seguridad en el ciclo de despliegue. Busco prácticas o roles junior en ingeniería de datos, IA/ML y desarrollo de software.

### Formación
**Ingeniería de Sistemas — Universidad EAFIT** · Ene 2024 – Actualidad (graduación esperada 2028)
- Líneas de profundización: Ingeniería de Datos e Inteligencia Artificial · PCA 4.54/5.0
- Cursos relevantes: Sistemas Intensivos en Datos · Bases de Datos Avanzadas · Gestión y Gobernanza de Datos · Redes Neuronales y Aprendizaje Profundo · Fundamentos de Aprendizaje Automático · Estadística Multivariada · Ciberseguridad · Telemática
- Semillero de Investigación en Ciberseguridad [nombre exacto y fechas] · [Páramo CTF, si aplica]

### Experiencia

**Desarrollador de Software — LabSoft, Laboratorio de Software, Universidad EAFIT** · Jun 2026 – Actualidad
*Laboratorio que construye software en equipo para la universidad y su comunidad.*
- **TaskBoard:** construí la base de la aplicación de gestión de proyectos, integrantes y tareas: modelo de datos, API en Django REST con autenticación JWT, pantallas en Vue 3 + TypeScript y despliegue con Docker. *Python, DRF, Vue 3, TypeScript, Docker.*
- **Mobility:** gestión de movilidades académicas y sus presupuestos. Implementé el modelo base de presupuestos con herencia multitabla, cinco tipos nuevos de presupuesto (del modelo y la API a los formularios en Vue), el rol que procesa los presupuestos aprobados, con bloqueo de los ya procesados, y la exportación a Excel. *Django, DRF, Vue 3.*
- **Cacao:** parte web de una PWA de visión por computador que revisa la salud del cacao sin conexión: API que guarda las inspecciones, envío desde la PWA y ubicación de cada foto. *Django, DRF, Vue, PWA.*
- **Programas de Asignaturas:** modelos y API de cursos y programas, buscador en Vue y carga masiva desde el administrador. *DRF, Vue 3, TypeScript.*
- **Presenter:** adapté una app de escritorio para presentar en clase a Windows y Linux (X11), con atajos globales, y generé los instalables con PyInstaller. *Python, PyQt6, PyInstaller.*

**Desarrollador de Software — Inmersión empresarial, Área de Talento Humano — Forjas Bolívar S.A.S.** · Abr 2026 – [fin]
- **Plataforma de información del personal:** aplicación web interna que reemplaza el Excel de personal, con acceso por perfil a nivel de filas y columnas, historial de cambios, cortes mensuales, reportes en Excel/CSV/PDF, analítica y alertas de vencimiento de contratos. *Django REST Framework, Vue 3, TypeScript, SQL Server.*
- **Asistente virtual de Talento Humano:** chatbot de autoservicio en Botpress, publicado con widget web y código QR, con menús guiados y respuestas validadas por el área.
- **Digitalización de actas de capacitación:** app en AppSheet que reemplaza el formato en papel, con tablas relacionales, registro de asistentes, firma digital y tablero de seguimiento.
- Documentación técnica, registro de decisiones e informes de entrega para traspasar cada solución al área de TI.

**Monitor Académico de Bases de Datos — Universidad EAFIT** · 2025-2
- Acompañé a estudiantes en modelado relacional, diagramas ER, SQL y buenas prácticas de diseño, guiando talleres prácticos.

### Proyectos de datos e IA
- **Plataforma de detección de fraude en tiempo real** (equipo · Sistemas Intensivos en Datos) — Cooperativa ficticia que autoriza compras con tarjeta y debe detectar ataques de prueba de tarjetas al instante.
  - App transaccional en Django REST y Vue 3 sobre PostgreSQL que emite un log de eventos de negocio.
  - Detección con Flink SQL sobre eventos de Kafka en ventanas de 5 minutos, con alertas que vuelven a la app.
  - Ingesta incremental y zona curada con AWS Glue y Step Functions sobre un data lake en S3; modelo estrella y cubos en Athena publicados en una página OLAP.
  - *Kafka, Flink, AWS Glue, Step Functions, S3, Athena, Django, Vue, PostgreSQL, Docker.*
- **Plataforma de datos en AWS para una librería en línea (BookStore Co.)** (individual) — Migración de una aplicación OLTP a una plataforma analítica.
  - Despliegue en EC2 con Docker y PostgreSQL en RDS dentro de una VPC con subredes públicas y privadas, bastion host y VPC endpoints, aprovisionada con AWS CLI.
  - Ingesta batch incremental de 4 entidades a un data lake en S3 con Glue y EMR (PySpark), orquestada con Step Functions, programada con EventBridge y con watermarks en Parameter Store.
  - Streaming de eventos de navegación con Kinesis Data Streams y Firehose, y una alternativa con Kafka autogestionado; data profiling de la zona raw con Athena.
- **De archivos CSV a un data lake** (individual) — Validación de lotes de ventas y productos de datos en zonas raw, curated, quarantine, products y results, con tablas Apache Iceberg consultadas desde Athena y una app web estática que consume los resultados. *S3, Glue, EMR, PySpark, Iceberg, Athena.*
- **AlertaNexo: clasificación de tweets humanitarios en desastres** (equipo · Redes Neuronales y Aprendizaje Profundo)
  - Pipeline sobre ~77 mil tweets de HumAID, reservando desastres completos para medir generalización.
  - BiLSTM con GloVe frente a fine-tuning de Transformers: XLM-R large logra F1-macro 0,74 en el test en inglés; traducción de HumAID al español y un conjunto colombiano para evaluar.
  - App en FastAPI y React con clasificación en tiempo real (Server-Sent Events), desplegada en Hugging Face Spaces.
  - *Python, PyTorch, Hugging Face Transformers, FastAPI, React, Docker.*
- **Destilación de LLMs: tradicional vs. guiada por RAG** (investigación en equipo) — Compara la destilación tradicional con la guiada por un LLM mayor apoyado en RAG. Mi parte fue el pipeline de datos: scraping a escala del portal SUIN a partir de robots.txt y sitemaps (de decenas a miles de documentos legales), limpieza de PDF/HTML conservando metadatos legales y métricas de calidad para filtrar el corpus. *Python, web scraping, NLP, RAG, pandas.*
- **Startup Success + LLM** (equipo · Inteligencia Artificial) — Predicción de adquisición o cierre de startups con ML explicable (SHAP) y narrativas generadas por un LLM. Mi parte: análisis exploratorio, limpieza, partición estratificada, balanceo con SMOTE solo en entrenamiento y despliegue de la app en Streamlit. *pandas, scikit-learn, imbalanced-learn, Streamlit.*

### Proyectos de software y seguridad
- **Mourly: app de citas universitaria en producción** (equipo) — Motor de emparejamiento semanal (elegibilidad, compatibilidad ponderada y asignación estable), coordinación de citas por enlace tokenizado, inicio de sesión sin contraseña con envío de códigos protegido contra abuso, fotos con URLs firmadas en Google Cloud Storage, CI con GitHub Actions y despliegue con Docker y reversión automática. *NestJS, Next.js, TypeScript, Prisma, PostgreSQL, GCP.*
- **AstroTech Store** (equipo) — E-commerce en producción. Desarrollé autenticación con control de acceso por roles, reseñas, pedidos, códigos de descuento y administración de usuarios, y el CI/CD con GitHub Actions (pruebas, Laravel Pint y escaneo OWASP ZAP) con despliegue en Docker y Google Cloud. *Laravel 12, PHP, MySQL, Docker, GitHub Actions.*
- **Pruebas de seguridad ofensiva** (curso de Ciberseguridad, equipo) — Resolución y documentación de retos web de RootMe, del lado del servidor y del cliente, para el informe de pruebas del equipo. *Burp Suite, Nmap, Wireshark, herramientas de desarrollador.*
- **Diseño y configuración de red empresarial** (curso de Telemática) — Red simulada con VLANs y enrutamiento inter-VLAN, OSPF y BGP, NAT, servicios DHCP, DNS, SSH y correo, y red inalámbrica. *Cisco Packet Tracer.*
- **Otros:** IoT Monitoring System (sensores en Python, cliente web en Spring Boot con WebSocket) · Cerebro Helsinki (ETL de seis fuentes urbanas abiertas) · FileUtility (compresión y cifrado concurrente en C++).

### Habilidades técnicas
- **Lenguajes:** Python, SQL, TypeScript, JavaScript, Java, C++, PHP
- **Ingeniería de datos:** ingesta batch incremental con watermarks y por streaming, data lakes por zonas, data profiling, modelado OLTP y OLAP; Apache Spark (PySpark), Apache Kafka, Apache Flink, Apache Iceberg, Parquet; web scraping (BeautifulSoup, Scrapy, Selenium)
- **Cloud:** AWS (EC2, VPC, RDS, S3, Glue, EMR, Athena, Step Functions, EventBridge, Kinesis, Firehose, Parameter Store, IAM, CloudWatch, CLI) · Google Cloud
- **Ciencia de datos e IA:** machine learning supervisado y no supervisado, deep learning, NLP, Transformers, LLMs, RAG, ML explicable; PyTorch, TensorFlow/Keras, Hugging Face, scikit-learn, pandas, NumPy, Matplotlib, SHAP
- **Desarrollo de software:** Django, Django REST Framework, FastAPI, Vue 3, React, Next.js, NestJS, Laravel, Tailwind CSS · PostgreSQL, SQL Server, MySQL, SQLite, MongoDB · Docker, Docker Compose, GitHub Actions, Git
- **Seguridad y redes:** autenticación JWT, control de acceso por roles y perfiles, OWASP ZAP en CI, Burp Suite, Nmap, Wireshark · VLAN, OSPF, BGP, NAT, DHCP, DNS
- **Otras:** Botpress, AppSheet · Linux, Windows

### Idiomas y certificaciones
- **Idiomas:** Español (nativo) · Inglés B2 (APTIS, British Council)
- **Certificaciones:** Machine Learning y Data Science con Python (Udemy) · Intro to AI Ethics (Kaggle) · Git y GitHub (Udemy)

---

## 4. LinkedIn — diagnóstico

Tu titular y tu banner te presentan como "Software Development | Database Architecture | Process Automation | Cybersecurity". Las palabras **Data** y **AI** no aparecen en nada visible.

| Sección | Hallazgo | Acción |
|---|---|---|
| Titular / banner | Sin Data ni AI | Reescribir (§5.1); banner nuevo 1584×396 con la estética del portafolio |
| Acerca de | "fifth semester", stack viejo, no menciona datos ni IA | Reescribir (§5.2) |
| Destacado | No existe | Portafolio · AlertaNexo · Detección de fraude · Mourly |
| Experiencia | **Falta LabSoft**; Forjas con fecha de marzo, describe planes y lista "Python, data analytics" | Añadir LabSoft y reescribir Forjas (§5.3) |
| Proyectos | Solo 3; TrainerView con stack equivocado; la destilación sin tu parte | Ver §5.4 |
| Aptitudes | 36: unas 8 de relleno y "Docker Swarm" sin respaldo; faltan SQL, AWS, PySpark, Kafka, PyTorch y NLP | Ver §5.5 |
| Educación | Sin PCA, líneas de profundización ni cursos | Completar (§5.6) |
| Idiomas | Inglés en "básica profesional" aunque tienes B2 | → "Competencia profesional" |
| Actividad | 0 publicaciones | Ver §7 |

---

## 5. LinkedIn — borradores (en inglés)

### 5.1 Titular
`Systems Engineering Student @ EAFIT | Data Engineering · AI/ML · Software Development | AWS · Python · PySpark · Kafka · Django | Security-minded`

### 5.2 Acerca de
> I'm a Systems Engineering student at Universidad EAFIT (Medellín, Colombia) specializing in **Data Engineering and Artificial Intelligence** (GPA 4.54/5.0). I like the full path of a data product: getting the data in, shaping it, putting a model on top, and shipping it as software people actually use.
>
> **What I've built**
> • Data platforms on AWS: incremental batch and streaming ingestion (Glue, EMR/PySpark, Kinesis, Kafka), zoned data lakes on S3, Iceberg tables and Athena.
> • Real-time card-fraud detection with Kafka and Flink SQL, feeding alerts back into a Django + Vue transactional app.
> • NLP and deep learning: fine-tuned Transformers (XLM-R) to classify humanitarian tweets during disasters, deployed with FastAPI + React.
> • Production software: a university dating platform (NestJS, Next.js, PostgreSQL) and a deployed e-commerce store with CI/CD and OWASP ZAP scans.
>
> I develop internal tools at **LabSoft**, EAFIT's software lab, and during a company immersion I built an HR information platform, a self-service chatbot and a digital training-records app. I'm also part of EAFIT's cybersecurity research group.
>
> I care about building things that hold up: tests, CI/CD, access control and a security mindset are part of how I work, not an afterthought.
>
> **Stack:** Python · SQL · TypeScript · AWS · PySpark · Kafka · PyTorch · Hugging Face · scikit-learn · Django · Vue · Docker
>
> Open to **internships and entry-level roles in data engineering, ML/AI and software development**. Portfolio: juantrujillom.github.io

### 5.3 Experiencia
Mismas viñetas del CV (§3), traducidas al inglés:
- **LabSoft — Software Developer** (nueva) · Jun 2026 – Present · Aptitudes: Django · Django REST Framework · Vue.js · TypeScript · Docker
- **Forjas Bolívar S.A.S — Software Developer · Company Immersion (HR)** (reescrita) · **Apr** 2026 – [fin] · Aptitudes: Django · Vue.js · SQL Server · Botpress · AppSheet · Database design
- **Academic Database Monitor** · se mantiene

### 5.4 Proyectos
**Añadir:** Real-Time Fraud Detection Platform · AlertaNexo · BookStore Co. Data Platform on AWS *(sin enlace)* · From CSV Files to a Data Lake *(sin enlace)* · Mourly · Startup Success + LLM · Offensive Security Testing (RootMe)
**Editar:** "Investigative Research: LLM Distillation" → añadir tu parte (pipeline de datos legales) · "TechStore" → **AstroTech Store**, con repo, demo y tu parte
**Eliminar:** TrainerView

### 5.5 Aptitudes
- **Fijar Top 5:** Data Engineering · Machine Learning · Python · Amazon Web Services (AWS) · SQL
- **Añadir:** Apache Spark · Apache Kafka · Apache Flink · ETL · Data Lakes · AWS Glue · Amazon Athena · PyTorch · Natural Language Processing (NLP) · Hugging Face Transformers · scikit-learn · pandas · Django REST Framework · Vue.js · TypeScript · FastAPI · Next.js · CI/CD · Burp Suite · Nmap · Wireshark · Computer Networking
- **Quitar:** Docker Swarm · Diseño centrado en el usuario · Technical Documentation (por los model cards) · Algorithmic Bias / Bias Detection · Fairness in Machine Learning · AI Ethics (se conserva "IA responsable")

### 5.6 Educación, idiomas y contacto
- **Educación:** PCA, líneas de profundización y cursos del CV. En actividades: LabSoft · Semillero de ciberseguridad · [Páramo CTF]. Se quita "Forjas Bolívar Immersion", que ya está en Experiencia.
- **Idiomas:** Inglés → Competencia profesional.
- **Contacto:** añadir GitHub como segundo sitio web.
- **"Tengo interés en":** prácticas como Data Engineer, ML Engineer o Software Engineer · Medellín o remoto.

---

## 6. Portafolio (cambio pequeño)
- `src/data/site.ts`: URL de LinkedIn → `https://www.linkedin.com/in/juan-esteban-trujillo-montes/`.
- Opcional: botón "Descargar CV" con un PDF sin teléfono.

---

## 7. Fortalecer el perfil (próximos 3 meses)

**Proyectos nuevos, por impacto**
1. **Analítica de logs de seguridad y detección de intrusiones:** logs (CIC-IDS2017 o Zeek) → Kafka → S3/Iceberg → features con PySpark → detección de anomalías → tablero. Une datos, IA y seguridad.
2. **Evaluador de seguridad para apps con LLM:** un RAG pequeño, un banco de ataques de prompt injection y de fuga de datos, y métricas de cada defensa.
3. **Pipeline de datos abiertos de Colombia** con Airflow o Dagster, dbt y DuckDB. Cubre la orquestación que hoy no tienes.
4. *(Rápido)* **Write-ups** de RootMe y de los retos del semillero en un repositorio público.

**Certificaciones:** AWS Cloud Practitioner → AWS Certified Data Engineer – Associate. Para seguridad: Google Cybersecurity Certificate y, más adelante, Security+.

**Contenido (1 publicación cada 2 semanas):** lanzamiento del portafolio → AlertaNexo → arquitectura de detección de fraude → aprendizajes de la inmersión → write-up de seguridad → un proyecto de LabSoft.

**Red:** 2–3 recomendaciones (un profesor de datos, el líder de LabSoft y tu tutor en la inmersión) y validaciones del Top 5.

---

## 8. Orden de ejecución (tras la luz verde)
1. `CV_final_es.tex` → lo revisas en Overleaf → `CV_final_en.tex`.
2. LinkedIn, por Chrome y sección por sección, mostrándote cada texto antes de guardar y con "Compartir con tu red" desactivado: titular, banner y Acerca de → experiencia → proyectos → aptitudes → educación, idiomas, contacto y Destacado.
3. Portafolio: URL de LinkedIn.

---

## 9. Datos que faltan (no bloquean la luz verde)
- **Fecha de fin en Forjas:** ¿agosto, octubre o diciembre de 2026, o sigue vigente?
- **Semillero:** nombre exacto y desde cuándo participas. ¿Páramo CTF fue una competencia en la que participaste? ¿Con algún resultado?
