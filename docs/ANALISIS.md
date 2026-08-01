# Análisis de Repositorios — Insumo para el Portafolio

> Fase 1. Fuente: 30 repos en `/Users/juantrujillo/repos` + metadata de GitHub (`gh`) al 2026-07-30.
> Objetivo del cruce: rol **Full Stack / Backend junior**. No incluye lectura línea por línea; solo esencia.

---

## 1. Resumen ejecutivo

- **30 repos** en total, todos existen en GitHub y en disco. **3 son forks** (de compañeros/profesor): `TallerIA_PI`, `labsoft-mobility`, `labsoft-website`.
- **Ningún repo tiene LICENSE.** Es lo primero a corregir antes de mostrarlos públicamente.
- **2 proyectos del CV no tienen repo alguno:** `TrainerView` y `QuoteAndBuild`. No están ni clonados ni en tu GitHub. Hay que decidir qué hacer con ellos (ver §4 y §7).
- **3 repos privados** con contenido fuerte: `Legal-Docs-Pipeline`, `Finance-Project`, `labsoft-mobility`. Un portafolio público no puede enlazarlos como demo hasta que decidas hacerlos públicos.
- Tus mejores piezas para un rol full-stack/backend **no son las que más destaca el CV**: `theconnection` e `iot-monitoring-system` son más fuertes técnicamente que varios proyectos listados en la hoja de vida.

---

## 2. Inventario completo (metadata)

| Repo | Propio/Fork | Vis. | Stack principal | Últ. push | Commits | Demo viva | README |
|------|-------------|------|-----------------|-----------|---------|-----------|--------|
| astro-tech-store | Propio | Púb | Laravel 12 / PHP / MySQL / Bootstrap / Docker | 2026-05 | 33 | ✅ duckdns | ✅ excelente |
| theconnection | Propio | Púb | NestJS + Next.js/React + Prisma + PostgreSQL + LangChain | 2026-07 | 2 (PR-based) | ✅ Vercel | ✅ bueno |
| iot-monitoring-system | Propio | Púb | C (server) + Python (auth) + Java/Spring + WebSocket + Docker | 2026-04 | 44 | ❌ | ✅ excelente |
| startup-success-llm | Propio | Púb | Python / XGBoost / SHAP / LLM Groq / Streamlit | 2026-05 | 28 | ⚠️ video | ✅ bueno |
| Legal-Docs-Pipeline | Propio | **Priv** | Python / scraping / RAG / MLM | 2026-03 | 16 | ❌ | ✅ excelente |
| Finance-Project | Propio | **Priv** | React + TS + PostgreSQL + Drizzle + blockchain | 2025-09 | 51 | ❌ | ⚠️ medio |
| FileUtility-GSEA | Propio | Púb | C++ / concurrencia / compresión / AES | 2025-11 | 48 | ❌ | ✅ bueno |
| OnlineStore | Propio | Púb | Laravel / PHP / MySQL | 2026-02 | 10 | ❌ | ❌ default Laravel |
| LaravelCourse | Propio | Púb | Laravel (ejercicios de curso) | 2026-04 | 10 | ❌ | ❌ default |
| Music-Store | Propio | Púb | Flask / Python / SQL | 2025-07 | 2 | ❌ | ❌ sin README |
| MovieReviewsProject | Propio | Púb | Django / pandas / matplotlib | 2025-09 | 30 | ❌ | ❌ sin README |
| ADA_PF_...Cappelletti | Propio | Púb | C++ (algoritmos sobre dataset churn) | 2026-05 | 23 | ❌ | ✅ bueno |
| tp01-brute-force-backtrackin | Propio | Púb | C++ (fuerza bruta/backtracking, curso) | 2026-04 | 13 | ❌ | ✅ ok |
| IA-WorkShops | Propio | Púb | Jupyter (6 talleres IA/transformers) | 2026-04 | 8 | ❌ | ❌ |
| MINIST-MultiClassifier | Propio | Púb | Python (clasificador, app) | 2026-02 | 4 | ❌ | ⚠️ mínimo |
| FashionMinist-Classifier | Propio | Púb | Python (clasificador) | 2026-03 | 1 | ❌ | ❌ |
| Iris-Classifier | Propio | Púb | Python (clasificador) | 2026-02 | 3 | ❌ | ❌ |
| pokeneas | Propio | Púb | Node/Express + EJS + Docker + CI | 2026-05 | 4 | ❌ | ❌ |
| randomquotes | Propio | Púb | Node/Express + Docker + CI | 2026-04 | 3 | ❌ | ❌ |
| Project1-Procplanner | Propio | Púb | C++ (planificador de procesos, SO) | 2025-08 | 27 | ❌ | ✅ ok |
| Project2-KarelJRobot-Buses | Propio | Púb | Java (Karel J Robot, curso) | 2025-09 | 10 | ❌ | ✅ ok |
| FinalProject-OrgComp | Propio | Púb | Jack/Nand2Tetris (Flappy Bird) | 2025-11 | 10 | ⚠️ video | ✅ ok |
| FinalProject-...-diaz | Propio | Púb | Python (parser LL/SLR, compiladores) | 2025-05 | 16 | ❌ | ✅ ok |
| AppWebBasicForm | Propio | Púb | PHP (formulario básico) | 2026-01 | 3 | ❌ | ⚠️ mínimo |
| Tempo_Check | Propio | Púb | Java (subida de archivos, 2024) | 2024-04 | 21 | ❌ | ❌ |
| labsoft-mobility | **Fork** (danielgara) | **Priv** | Django + Vue 3 (proyecto de equipo) | 2026-07 | 136* | ❌ | ✅ ok |
| labsoft-website | **Fork** (danielgara) | Púb | HTML/CSS (landing de equipo) | 2026-07 | 10 | ❌ | ❌ |
| TallerIA_PI | **Fork** (jdmartinev) | Púb | Django (taller del profesor) | 2025-10 | 149* | ❌ | ✅ guía |
| JuanTrujilloM | Propio | Púb | README de perfil de GitHub | 2026-07 | 10 | — | meta |
| JuanTrujilloM.github.io | Propio | Púb | vacío (solo README) | 2026-07 | 1 | — | destino deploy |

\* Commits altos en forks reflejan actividad total del repo original, no solo tu autoría aislada.

---

## 3. Puntuación (0–5 por eje)

Ejes: **Rel** = relevancia Full Stack/Backend junior · **Com** = completitud (README, tests, CI, deploy) · **Aut** = autoría real (penaliza forks y tareas de clase triviales) · **Act** = actualidad · **Vis** = qué tan bien se muestra visualmente. **Σ** = suma (máx. 25).

| Repo | Rel | Com | Aut | Act | Vis | Σ |
|------|:---:|:---:|:---:|:---:|:---:|:--:|
| **astro-tech-store** | 5 | 5 | 5 | 4 | 5 | **24** |
| **theconnection** | 5 | 4 | 3 | 5 | 4 | **21** |
| **iot-monitoring-system** | 4 | 4 | 4 | 3 | 3 | **18** |
| **startup-success-llm** | 3 | 4 | 4 | 4 | 4 | **19** |
| **Legal-Docs-Pipeline** | 4 | 4 | 5 | 3 | 1 | **17** |
| FileUtility-GSEA | 3 | 4 | 4 | 2 | 1 | 14 |
| Finance-Project | 4 | 3 | 2 | 1 | 3 | 13 |
| OnlineStore | 4 | 2 | 3 | 3 | 2 | 14 |
| MovieReviewsProject | 3 | 2 | 3 | 2 | 3 | 13 |
| ADA_PF_...Cappelletti | 2 | 3 | 3 | 4 | 2 | 14 |
| Music-Store | 3 | 2 | 3 | 1 | 2 | 11 |
| labsoft-mobility (fork) | 4 | 3 | 3 | 5 | 3 | 18† |
| tp01-brute-force | 2 | 3 | 3 | 3 | 2 | 13 |
| IA-WorkShops | 2 | 2 | 2 | 3 | 3 | 12 |
| MINIST-MultiClassifier | 2 | 2 | 2 | 3 | 3 | 12 |
| FashionMinist-Classifier | 2 | 1 | 2 | 3 | 3 | 11 |
| Iris-Classifier | 2 | 1 | 2 | 3 | 3 | 11 |
| pokeneas | 2 | 2 | 3 | 4 | 2 | 13 |
| randomquotes | 2 | 2 | 3 | 3 | 1 | 11 |
| LaravelCourse | 2 | 2 | 2 | 3 | 2 | 11 |
| Project1-Procplanner | 2 | 3 | 3 | 1 | 2 | 11 |
| Project2-KarelJRobot | 1 | 3 | 3 | 1 | 3 | 11 |
| FinalProject-OrgComp | 1 | 2 | 3 | 2 | 3 | 11 |
| FinalProject-...-diaz | 2 | 3 | 3 | 1 | 1 | 10 |
| AppWebBasicForm | 1 | 2 | 2 | 3 | 1 | 9 |
| Tempo_Check | 1 | 1 | 2 | 0 | 2 | 6 |
| labsoft-website (fork) | 2 | 2 | 1 | 5 | 3 | 13† |
| TallerIA_PI (fork) | 1 | 2 | 1 | 2 | 2 | 8† |

† Forks: el Σ no debe leerse igual que un repo propio; la autoría no es exclusivamente tuya.

---

## 4. Cruce con `PERFIL.md`

### 4.1 Tecnologías del CV SIN respaldo (o respaldo débil) en repos

| Tecnología del CV | Estado | Detalle |
|-------------------|--------|---------|
| **MongoDB** | ❌ Sin respaldo | Ningún repo usa Mongo. El proyecto que lo justificaba (`TrainerView`) no existe como repo. |
| **Express.js / Node.js** | ⚠️ Débil | Solo en `pokeneas` y `randomquotes`, que son demos triviales de Docker/CI, no apps reales. |
| **React** | ✅ Respaldado | `theconnection` (Next.js público) y `Finance-Project` (privado). |
| **Tailwind CSS** | ✅ Respaldado | `theconnection` (público). |
| **NumPy / Pandas / Matplotlib** | ✅ Respaldado | `startup-success-llm`, `MovieReviewsProject`, notebooks IA. |
| **Django / Laravel / PostgreSQL / MySQL** | ✅ Respaldado | Sobra evidencia. |
| **Botpress / AppSheet / Rstudio** | ➖ No aplica | Herramientas no-code / experiencia laboral (Forjas Bolívar); no se esperan en repos. |

### 4.2 Repos que demuestran algo que el CV NO menciona (deberías añadirlo)

- **Docker + CI/CD (GitHub Actions):** `astro-tech-store` (deploy a GCP), `iot-monitoring-system`, `pokeneas`, `randomquotes`. El CV **no lista Docker ni CI/CD** y claramente lo usas.
- **NestJS, Prisma, LangChain, JWT/Passport, AWS S3, Swagger** (`theconnection`): stack backend moderno ausente del CV.
- **Next.js** (`theconnection`): ausente del CV (el CV solo dice "React").
- **C / programación de sockets TCP / sistemas distribuidos / Spring Boot** (`iot-monitoring-system`): ausente del CV.
- **XGBoost, SHAP, Streamlit, Groq** (`startup-success-llm`): el CV habla de LLMs en general pero no de estas herramientas concretas de ML explicable.
- **Concurrencia / thread pools / compresión (Huffman, LZW) / AES** (`FileUtility-GSEA`): ausente del CV.
- **Web scraping + preparación de datos para RAG/MLM** (`Legal-Docs-Pipeline`): el CV menciona "RAG" pero no el trabajo de ingeniería de datos que hay detrás.

### 4.3 Discrepancias a resolver contigo

- **MusicStore (CV) vs `Music-Store` (repo):** el CV lo describe como *"HTML, CSS, JavaScript, MySQL"*, pero el repo real es **Flask/Python + SQL**. Hay que alinear la descripción.
- **TechStore (CV) = `astro-tech-store`:** coincide bien (Laravel/PHP/MySQL). Solo cambia el nombre.
- **LLM Distillation + RAG (CV):** el respaldo más cercano es `Legal-Docs-Pipeline` (privado) — pero el CV describe *comparación de métodos de destilación*, y el repo es más bien el *pipeline de datos/RAG*. Confirmar si hay un segundo repo de destilación o si es este.
- **TrainerView (CV):** sin repo. **QuoteAndBuild (CV):** sin repo.

---

## 5. Recomendación para el portafolio (4–6 repos)

### Selección principal (4 — sólidos y sin bloqueos)

1. **astro-tech-store** — *Tu mejor carta.* E-commerce full-stack Laravel 12, desplegado y vivo, bilingüe, Docker + CI/CD a GCP, panel admin con roles. Respalda el "TechStore" del CV. **Debe ser el proyecto destacado #1.**
2. **theconnection** — El proyecto más moderno y "de producto": NestJS + Next.js + Prisma + PostgreSQL + IA (LangChain), desplegado en Vercel. Demuestra arquitectura backend seria y trabajo en equipo. *(Aclarar tu rol/aporte específico, ver §7.)*
3. **iot-monitoring-system** — Diferenciador técnico: sistemas distribuidos, sockets TCP, multi-lenguaje (C/Python/Java), dashboard en tiempo real, protocolo propio. Ideal para señalar perfil **backend**.
4. **startup-success-llm** — Cubre el eje **datos/IA** del perfil: ML (XGBoost) + explicabilidad (SHAP) + LLM + app Streamlit. Bien documentado, con demo en video.

### Selección condicional (elige 1–2 para llegar a 5–6)

5. **Legal-Docs-Pipeline** — Contenido excelente (RAG/NLP, scraping, evaluación de calidad) y respalda el proyecto estrella de IA del CV. **Bloqueo: es privado y no tiene UI.** Recomendable **hacerlo público** (revisando que no haya datos sensibles) y presentarlo como estudio/pipeline, no como demo visual.
6. **FileUtility-GSEA** — Aporta profundidad de **CS/backend de bajo nivel** (C++, concurrencia, cripto). Buen contrapeso a los proyectos web. Contra: es CLI (poco visual) y algo antiguo.

**Alternativa a la #6 si prefieres respaldar el CV literalmente:** `Music-Store` (es el "MusicStore" del CV), pero requiere trabajo: hoy no tiene README, es de 2025-07 y su descripción en el CV no coincide con el stack real.

> **Sobre `labsoft-mobility`:** técnicamente relevante (Django + Vue, muy reciente, con aporte real tuyo de muchos commits), **pero es un fork privado de un compañero.** No lo pondría como tarjeta de proyecto; sí conviene mencionarlo en la sección de *experiencia/trabajo en equipo* como proyecto colaborativo de ingeniería de software.

### Justificación de exclusiones relevantes (una línea)

- **Finance-Project:** privado, de 2025-09, con señales de andamiaje (export tipo Replit, `dist/` commiteado) y vocabulario blockchain difícil de sustentar en entrevista.
- **OnlineStore / LaravelCourse:** redundantes con `astro-tech-store` y con README default de Laravel; parecen ejercicios de curso.
- **MovieReviewsProject:** Django decente pero sin README y desactualizado; superado por otros.
- **Music-Store:** proyecto del CV, pero sin README, antiguo y con descripción desalineada.
- **Clasificadores** (`Iris`, `FashionMinist`, `MINIST-Multi`): mini-demos de 1–4 commits; a lo sumo un repo agrupado, no tarjetas individuales.
- **pokeneas / randomquotes:** demos de Docker/CI triviales; útiles como evidencia de DevOps en el texto, no como proyecto.
- **ADA_PF, tp01, Project1-Procplanner, Project2-Karel, FinalProject-OrgComp, FinalProject-…-diaz:** tareas de asignaturas (algoritmos, SO, compiladores, Nand2Tetris); poco relevantes para full-stack.
- **AppWebBasicForm, Tempo_Check:** triviales/antiguos.
- **IA-WorkShops:** notebooks de talleres; material de aprendizaje, no producto.
- **TallerIA_PI, labsoft-website:** forks con autoría no exclusiva.
- **JuanTrujilloM / JuanTrujilloM.github.io:** infraestructura (README de perfil y destino de deploy), no proyectos.

---

## 6. Recomendación sobre proyectos del CV sin repo

- **TrainerView** y **QuoteAndBuild** están en el CV pero **no existen como repo**. Opciones (tú decides en Fase 3):
  a) Localizar el código (¿otra cuenta, local sin subir, repo de un compañero?) y publicarlo.
  b) Incluirlos en el portafolio **sin enlace a repo/demo**, solo como descripción.
  c) Omitirlos del portafolio para no tener tarjetas sin evidencia.
- No inventaré enlaces, métricas ni capturas para estos dos. Necesito tu instrucción.

---

## 7. Qué le falta a cada repo seleccionado para verse profesional
*(Lista de tareas tuya, no mía. La construcción del portafolio no depende de completarla, pero cada punto sube la calidad percibida.)*

**Transversal a todos:** añadir un archivo `LICENSE` (MIT sugerida) — ningún repo tiene licencia hoy.

### astro-tech-store
- [ ] Añadir **capturas** (storefront, panel admin, carrito) al README.
- [ ] Verificar que la demo `astro-tech-store.duckdns.org` siga viva; si no, redeploy o marcar como "demo bajo pedido".
- [ ] Sección corta de "Decisiones técnicas" (por qué Laravel 12, roles, Docker+SQLite).
- [ ] `LICENSE`.

### theconnection
- [ ] Documentar **tu rol/aporte** dentro del equipo (qué módulos: chatbot, matching, notifications).
- [ ] Confirmar que la demo de Vercel esté funcional y con datos de muestra.
- [ ] Capturas del flujo principal (match semanal).
- [ ] `LICENSE` (coordinar con el equipo).

### iot-monitoring-system
- [ ] **Capturas o GIF** del dashboard en tiempo real (hoy el README es solo texto/ASCII).
- [ ] Instrucciones de "quickstart" con `docker-compose up` en 3 pasos, arriba del todo.
- [ ] Diagrama exportado como imagen (además del ASCII).
- [ ] `LICENSE`.

### startup-success-llm
- [ ] Desplegar la app Streamlit (Streamlit Community Cloud) para tener **demo viva**, además del video.
- [ ] Incrustar 2–3 gráficos SHAP en el README.
- [ ] `LICENSE`.

### Legal-Docs-Pipeline *(si decides incluirlo)*
- [ ] **Hacerlo público** tras revisar que no haya datos sensibles/scraping en gris.
- [ ] Añadir un diagrama del pipeline y 1–2 ejemplos de documento limpio (ya hay estructura en el README).
- [ ] `LICENSE`.

### FileUtility-GSEA *(si decides incluirlo)*
- [ ] Un **asciinema/GIF** mostrando comprimir+encriptar (compensa que es CLI).
- [ ] Tabla de benchmarks (ratios de compresión) si los tienes.
- [ ] `LICENSE`.

---

## 8. Decisiones tomadas (2026-07-30) — selección final

Juan confirmó lo siguiente:

1. **Selección: los 6 recomendados + `labsoft-mobility` + `TrainerView`** (aunque no sea propio, participó). → **8 proyectos** en el portafolio.
2. **`Legal-Docs-Pipeline`: se hará público** e incluye. (Tarea de Juan: hacerlo público revisando datos sensibles.)
3. **`TrainerView`: incluido**, usando el repo real del equipo → https://github.com/Alejoso/TrainerView. **`QuoteAndBuild`: descartado** (sin repo).
4. **MusicStore: corregido** en `PERFIL.md` (Flask/Python, no HTML/CSS/JS). *(Nota: Music-Store no es tarjeta del portafolio; solo se corrige el perfil.)*
5. **Docker/CI-CD: se menciona** como skill (añadido a `PERFIL.md`).

### Lista final de proyectos del portafolio (8)

| # | Proyecto | Repo | Naturaleza | Nota clave |
|---|----------|------|-----------|------------|
| 1 | AstroTech Store | JuanTrujilloM/astro-tech-store | Propio | Destacado #1, demo viva |
| 2 | TheConnection | JuanTrujilloM/theconnection | Equipo (repo propio) | Aclarar rol de Juan |
| 3 | IoT Monitoring System | JuanTrujilloM/iot-monitoring-system | Propio | Backend/distribuido |
| 4 | Startup Success + LLM | JuanTrujilloM/startup-success-llm | Equipo (repo propio) | Datos/IA |
| 5 | Legal Docs Pipeline | JuanTrujilloM/Legal-Docs-Pipeline | Propio (**pasar a público**) | RAG/NLP, sin UI |
| 6 | FileUtility-GSEA | JuanTrujilloM/FileUtility-GSEA | Propio | C++/concurrencia/cripto (CLI) |
| 7 | Labsoft Mobility | danielgara/labsoft-mobility (fork, **privado**) | Equipo/fork | Django+Vue; marcar como colaborativo; ¿demo/enlace? |
| 8 | TrainerView | **Alejoso/TrainerView** | Equipo (no propio) | Juan: 7 de 49 commits; marcar aporte |

### Datos verificados de proyectos no propios (para redactar tarjetas sin inventar)

- **TrainerView (Alejoso/TrainerView):** app web donde el usuario tiene una entrevista con un LLM que genera preguntas según su interés laboral y analiza sus respuestas. Stack real: **Next.js + TypeScript + MongoDB + OpenAI API**. Público, sin licencia, sin demo desplegada. Contribuciones: Alejoso 25, SSloan07 16, **JuanTrujilloM 7**, AndresPerezQ 1. → Este repo **sí respalda MongoDB y Next.js** del CV. Presentarlo honestamente como proyecto **colaborativo**.
- **Labsoft Mobility:** fork **privado** de `danielgara/labsoft-mobility`; Django (API) + Vue 3. Proyecto de equipo del curso de Laboratorio de Software con aporte real de Juan (muchos commits). Al ser privado, no habrá demo/enlace público salvo que el equipo lo haga público. Presentar como **experiencia colaborativa**.

### Puntos abiertos menores para Fase 3 (no bloquean Fase 2)

- Rol/aporte concreto de Juan en `theconnection`, `startup-success-llm`, `TrainerView` y `labsoft-mobility` (para redactar sin sobreatribuir). Puedo proponer texto y tú lo validas.
- ¿Qué enlace usamos para `labsoft-mobility` si sigue privado? (Sin demo, quizá solo descripción.)
