# LinkedIn — textos finales para aplicar

> Textos exactos que se pegarán en LinkedIn (en inglés). Aplican las decisiones del plan (`PLAN_LINKEDIN_CV.md`) y los ajustes del 2026-12-10: un titular sin herramientas ni frameworks y un Acerca de más general, en el tono del actual.
> Imágenes de las demos convertidas a JPG (LinkedIn no acepta WebP): `/private/tmp/claude-501/s/591936245829/scratchpad/linkedin-media/`. Los videos no se pueden subir a las secciones del perfil, así que cada proyecto lleva sus capturas más el enlace a la demo en vivo.

---

## 1. Titular

```
Systems Engineering Student @ EAFIT | Data Engineering · Artificial Intelligence · Software Development | Security-minded
```

## 2. Acerca de

```
I'm a Systems Engineering student at Universidad EAFIT in Medellín, Colombia, specializing in Data Engineering and Artificial Intelligence. What draws me to this field is the full picture: not just training a model or writing code that works, but understanding how data becomes something useful, and how a system gets designed, shipped and kept alive over time.

I enjoy working across that whole path: building data platforms in the cloud, developing machine learning models and turning them into applications people actually use. I've applied this in academic projects, at LabSoft, a professor-led development group that builds software for EAFIT, and during a company immersion, where I built internal tools for a Human Resources department. Along the way I've learned that building things well also means building them to be secure, which is why I'm part of Garabato, a cybersecurity research group at EAFIT.

I also worked as an Academic Monitor for Databases, helping fellow students through the fundamentals, which, honestly, taught me as much as the projects themselves.

Tools change. What I care about is understanding the problem and finding clean, thoughtful solutions to it.

I'm open to internships and entry-level roles in data engineering, AI and software development. If you're building something interesting with data or AI, let's talk.

Portfolio: juantrujillom.github.io
```

## 3. Experiencia

### 3.1 NUEVA — LabSoft
- **Cargo:** Software Developer
- **Tipo de empleo:** en blanco (no es un empleo contratado) · **Organización:** LabSoft (texto libre, sin vincular la página de Universidad EAFIT como empleador) · **Ubicación:** Medellín, Antioquia, Colombia · Presencial
- **Fechas:** jun. 2026 – actualidad
- **Descripción:**
```
LabSoft is a development group led by a professor at Universidad EAFIT, where we build software as a team for the university.

• TaskBoard: built the foundation of the app that manages the lab's projects, members and tasks: data model, API with JWT authentication, management screens and containerized deployment.
• Mobility: implemented the base budget model with multi-table inheritance, five new budget types (from the model and API to the Vue forms), the workflow that processes approved budgets and Excel export.
• Cacao: built the web side of an installable app (PWA) that checks cocoa health with computer vision: the API that stores field inspections, syncing from the PWA and locating each photo.
• Course Programs: course and program models and API, a Vue search screen and bulk upload from the admin.
• Presenter: brought a desktop app for presenting in class to Windows and Linux and produced the installers.

Technologies: Python, Django REST Framework, Vue 3, TypeScript, Docker.
```
- **Aptitudes:** Django · Django REST Framework · Vue.js · TypeScript · Docker
- **Multimedia:** capturas de TaskBoard, Cacao, Programas de Asignaturas y Presenter

### 3.2 REESCRITA — Forjas Bolívar S.A.S
- **Cargo:** Software Developer — Company Immersion (Human Resources)
- **Fechas:** **abr.** 2026 – dic. 2026 (hoy dice mar.)
- **Descripción:**
```
Company immersion program led by Universidad EAFIT, supporting the digital transformation of the Human Resources department.

• Employee Information Hub: internal web platform that replaces the staff spreadsheet, with profile-based access to rows and columns, change history, monthly snapshots, Excel/CSV/PDF reports, analytics and contract-expiry alerts.
• HR Virtual Assistant: self-service chatbot for employees built in Botpress, published through a web widget and QR code, with guided menus and department-approved answers.
• Training Records Digitization: AppSheet app that replaces the paper attendance form, with relational tables, digital signatures and a tracking dashboard.
• Technical documentation, decision records and handover reports to transfer each solution to IT.

Technologies: Django REST Framework, Vue 3, TypeScript, SQL Server, Botpress, AppSheet.
```
- **Aptitudes:** Django · Vue.js · SQL Server · Botpress · AppSheet · Diseño de bases de datos
- **Multimedia:** ninguna (confidencialidad)

### 3.3 Academic Database Monitor
Sin cambios.

---

## 4. Proyectos

Todos con "Asociado con: Universidad EAFIT", salvo Mourly.

### 4.1 NUEVO — Real-Time Fraud Detection Platform · nov. 2026
```
Team project for the Data-Intensive Systems course. A fictional credit union that authorizes card purchases needs to catch card-testing attacks instantly and understand how fraud behaves.

My part:
• Transactional app in Django REST and Vue 3 over PostgreSQL that emits a business event log.
• Real-time detection with Flink SQL over Kafka events on 5-minute windows, with alerts sent back to the app.
• Incremental ingestion and a curated zone with AWS Glue and Step Functions on an S3 data lake.
• Star schema and Athena cubes, published on a static OLAP page.
```
- **Aptitudes:** Apache Kafka · Apache Flink · AWS Glue · Amazon Athena · Data Lakes · Django
- **Multimedia:** portada + 3 capturas · enlace al repo github.com/JuanTrujilloM/fraud-detection-platform

### 4.2 NUEVO — AlertaNexo: Humanitarian Tweet Classification · oct. – nov. 2026
```
Team project for the Neural Networks and Deep Learning course. During a disaster thousands of messages are posted per minute: help requests and damage reports must be separated from noise in time.

My part:
• Data pipeline over HumAID (about 77k tweets), holding out whole disasters to measure generalization.
• GloVe BiLSTM against fine-tuned Transformers: XLM-R large reaches 0.74 macro-F1 on the English test set.
• Spanish translation of HumAID and an external Colombian set for evaluation.
• FastAPI and React demo app with real-time classification, deployed to Hugging Face Spaces.
```
- **Aptitudes:** PyTorch · Natural Language Processing (NLP) · Hugging Face Transformers · Aprendizaje profundo · FastAPI
- **Multimedia:** portada + 3 capturas · enlace al repo github.com/JuanTrujilloM/final-project-NN-DL

### 4.3 NUEVO — AWS Data Platform for an Online Bookstore (sin enlace)
```
Individual project for the Data-Intensive Systems course: migrating an OLTP application to an analytics platform on AWS.

• Deployed the app on EC2 with Docker and PostgreSQL on Amazon RDS inside a VPC with public and private subnets, a bastion host and VPC endpoints.
• Built incremental batch ingestion into an S3 data lake with AWS Glue and Amazon EMR (PySpark), orchestrated with Step Functions and scheduled with EventBridge, using watermarks.
• Implemented streaming ingestion of browsing events with Kinesis Data Streams and Data Firehose, plus an alternative with self-managed Apache Kafka.
• Profiled the raw zone with Athena.
```
- **Aptitudes:** Amazon Web Services (AWS) · Apache Spark · Apache Kafka · ETL · Data Lakes

### 4.4 NUEVO — From CSV Files to a Data Lake (sin enlace)
```
Individual project for the Data-Intensive Systems course. Evolved a CSV-based architecture into a data lake: validation of sales batches and data products on a bucket organized into raw, curated, quarantine, products and results zones, with Apache Iceberg tables queried from Athena and a static web app that consumes the results.
```
- **Aptitudes:** Amazon S3 · AWS Glue · Amazon Athena · Apache Spark · Data Lakes

### 4.5 NUEVO — Mourly: Dating App for University Students · may. 2026 – actualidad
```
Team project, live at mourly.com. An exclusive dating app for students at private universities in Colombia: one match per week, taken all the way to a confirmed in-person date.

My part:
• Weekly matching engine: eligibility, a weighted compatibility score and stable pair assignment.
• Date coordination through a tokenized link where each person picks times and places; the date is created when they overlap.
• Passwordless sign-in with abuse-protected code delivery and photos served with signed URLs.
• CI with GitHub Actions and Docker deployment with automatic rollback on Google Cloud.
```
- **Aptitudes:** NestJS · Next.js · TypeScript · PostgreSQL · Google Cloud
- **Multimedia:** portada + 3 capturas · enlace a mourly.com

### 4.6 NUEVO — Startup Success + LLM · may. – ago. 2026
```
Team project for the Artificial Intelligence course. Predicts whether a startup will be acquired or shut down from Crunchbase data, and explains each prediction with SHAP and LLM-generated narratives for a venture-capital analyst.

My part: exploratory analysis (class imbalance, sectors, funding, correlations), data cleaning and preparation (stratified split, scaling and SMOTE on the training set only) and deploying the Streamlit app.
```
- **Aptitudes:** Machine Learning · pandas · scikit-learn · Análisis de datos
- **Multimedia:** portada + 3 capturas · enlace a la demo startuplens-success-llm.streamlit.app

### 4.7 NUEVO — Offensive Security Testing (RootMe) (sin enlace)
```
Team project for the Cybersecurity course. Solved and documented server-side and client-side web challenges on RootMe for the team's offensive security testing report.
```
- **Aptitudes:** Burp Suite · Nmap · Wireshark · Ciberseguridad

### 4.8 EDITAR — "Investigative Research: LLM Distillation…"
- **Nuevo título:** LLM Distillation: Traditional vs RAG-Guided Approaches
```
Team research project comparing two LLM distillation approaches: traditional knowledge transfer, and distillation guided by a larger LLM backed by Retrieval-Augmented Generation (RAG), evaluated on quality, efficiency and knowledge retention.

My part was the data pipeline: large-scale web scraping of SUIN, Colombia's legal portal, driven by its robots.txt and sitemaps to go from dozens to thousands of documents; cleaning and structuring PDF and HTML while preserving legal metadata; and quality metrics to filter the corpus used by the models.
```
- **Aptitudes:** se añade Web scraping · **Enlace:** github.com/Alejoso/LLM-Distillation-RAG

### 4.9 EDITAR — "TechStore" → AstroTech Store
```
Team project, deployed in production. Full-stack e-commerce for tech products: a catalog with filters and reviews, a cart with discount codes and an admin panel.

My part: authentication with role-based access control, reviews, order management, discount codes and user administration, plus the CI/CD pipeline (tests, Laravel Pint and an OWASP ZAP security scan) and deployment with Docker on Google Cloud.
```
- **Multimedia:** portada + 3 capturas · enlaces al repo y a astro-tech-store.onrender.com

### 4.10 ELIMINAR — TrainerView

---

## 5. Aptitudes
- **Quitar:** Docker Swarm · Diseño centrado en el usuario · Technical Documentation (por los model cards) · Algorithmic Bias / Bias Detection · Fairness in Machine Learning · AI Ethics / Ética de la Inteligencia Artificial
- **Añadir** (se crean al asociarlas a los proyectos y experiencias): Data Engineering · SQL · Amazon Web Services (AWS) · Apache Spark · Apache Kafka · Apache Flink · ETL · Data Lakes · AWS Glue · Amazon Athena · PyTorch · NLP · Hugging Face Transformers · scikit-learn · pandas · Django REST Framework · Vue.js · TypeScript · FastAPI · Next.js · NestJS · CI/CD · Burp Suite · Nmap · Wireshark · Computer Networking
- **Top 5 (orden):** Data Engineering · Machine Learning · Python · Amazon Web Services (AWS) · SQL

## 6. Educación (Universidad EAFIT)
- **Fechas:** ene. 2024 – 2028 (sin cambios) · **Nota:** 4.54/5.0
- **Actividades y grupos:** `LabSoft · Garabato Cybersecurity Research Group · Páramo CTF` (se quita "Academic Database Monitor · Forjas Bolívar Immersion", que ya están en Experiencia)
- **Descripción:**
```
Specialization tracks: Data Engineering and Artificial Intelligence.
Relevant coursework: Data-Intensive Systems, Advanced Databases, Data Management and Governance, Neural Networks and Deep Learning, Foundations of Machine Learning, Multivariate Statistics, Cybersecurity and Telematics.
```

## 7. Otros
- **Banner:** imagen nueva de 1584×396 ("Data Engineering · Artificial Intelligence · Software Development" + github.com/JuanTrujilloM) con la estética del portafolio.
- **Idiomas:** Inglés → Competencia profesional.
- **Contacto:** añadir github.com/JuanTrujilloM como sitio web (Portafolio).
- **Destacado:** portafolio · AlertaNexo · Fraud Detection Platform · Mourly.
