# Hoja de ruta: Night como sistema de estudio completo

- **Fecha:** 2026-12-11
- **Fuente:** la persona pidió "un proyecto gigantesco" que aproveche todo lo que pueden hacer Claude, los conectores, los plugins y los agentes.
- **Estado:** propuesta. Cada fase se arranca cuando la persona la elige.

## La regla que manda sobre todo lo demás

Construir Night **nunca reemplaza horas de estudio**. El ingreso de la LAyGD (10/2 al 15/3/2027) es eliminatorio. Por eso cada pieza nueva tiene que cumplir al menos una de estas dos condiciones:

1. te ahorra tiempo de estudio, o
2. te enseña algo de la carrera: SQL, estadística, programación o matemática.

Y por la regla "nada entra sin que lo entienda", cada pieza viene con su explicación en `docs/diario/`. Construir Night es, también, tu curso de programación.

## Las cuatro capas del sistema

| Capa | Qué es | Dónde vive |
|---|---|---|
| 1. **Night** | La app que usás en el celular, el trabajo o la laptop | `app/` (artifact privado de claude.ai) |
| 2. **El cerebro** | La memoria, los apuntes y el protocolo, más Claude Code trabajando sobre el repositorio | este repositorio |
| 3. **Habilidades y agentes propios** | Recetas reutilizables (*skills*) y ayudantes con un solo rol (*agentes*), con tus reglas de estudio. Después se empaquetan como **un plugin propio** | `.claude/skills/` y `.claude/agents/` |
| 4. **Conectores y tareas programadas** | Gmail, Google Calendar, Drive, Docs, Sheets y Notion, más tareas que corren solas a una hora fija | tu cuenta de claude.ai |

### Lo que Night puede hacer y todavía no usa (verificado el 2026-12-11)

Night ya usa: base de datos, preguntarle a Claude, dictado por voz y tu usuario. La plataforma también ofrece:

- **`mcp`**: usar tus conectores desde la app. Por ejemplo, crear bloques de estudio en Google Calendar o buscar en Gmail las respuestas de la UNdeC. Cada uso pide tu permiso.
- **`tts`**: leerte un texto en voz alta, para repasar mientras viajás.
- **`assets`** y **`sample` con imágenes**: sacarle una foto a un ejercicio y que Claude te lo explique.
- **`downloads`**: generar un archivo para bajar, por ejemplo una planilla de práctica.
- **`desktop`**: instalar Night como app en la computadora.
- **`room`**: estudiar con otras personas en tiempo real.
- Programar **tareas** (por ejemplo, un repaso cada mañana) desde la propia app.

## Fase 1 (diciembre y enero): lo que más rinde para el ingreso

| # | Pieza | Qué hace | Te enseña |
|---|---|---|---|
| 1 | **Tarjetas con repaso espaciado** | Preguntas y respuestas que vuelven justo antes de que te olvides. "Hoy tenés 12 tarjetas" | Cómo un algoritmo decide fechas, y tablas con fechas |
| 2 | **Tutor socrático** | Te ayuda con un ejercicio dando primero pistas, de a una, y la solución al final | — |
| 3 | **Modo Feynman con voz** | Explicás un tema hablando. Claude te dice qué faltó y qué estuvo bien | — |
| 4 | **Simulacros cronometrados** (**hecho el 2026-12-24**, en Estudiar) | Un cuestionario y un "problema a desarrollar", con el estilo de los exámenes de años anteriores, corregidos con una grilla | — |
| 5 | **Foto → explicación** (**hecho el 2026-12-24**, en Estudiar, con pistas de a una) | Le sacás una foto a un ejercicio del cuadernillo y te lo explica paso a paso | — |
| 6 | **Google Calendar** | Los bloques de estudio y las fechas clave van a tu calendario, con avisos | — |
| 7 | **Vigía del mail** | Una tarea programada que cada mañana busca en Gmail mails de undec.edu.ar y unsl.edu.ar y te avisa | — |

- **Pestaña "Cerebro"** (pedida el 2026-12-11, **hecha el 2026-12-12**): tu memoria de estudio en el celular. Tus tarjetas de repaso para contestar ahí, tus apuntes con buscador, lo que te cuesta y tu progreso. Los datos salen del repositorio cada vez que se republica Night, así que el cerebro es uno solo: lo usan Claude y vos.

## Fase 2 (enero y febrero): el proyecto estrella

- **Laboratorio de SQL dentro de Night** (**hecho el 2026-12-24**, en Estudiar; usa la versión de SQLite en JavaScript puro, sin WebAssembly). Es una base de datos de verdad (SQLite) que corre en el navegador, con ejercicios graduados. Lo mejor: las consultas son **sobre tus propios datos de estudio**. Por ejemplo: "¿qué día de la semana te concentrás más?". **Por confirmar:** hay que probar que el artifact permita WebAssembly, que es la tecnología que usa SQLite en el navegador.
- **Laboratorio de Excel con Google Sheets.** Planillas de práctica que se corrigen solas, para lo que pide el ingreso.
- **Estadística de tu propio estudio.** Gráficos de tus minutos, tu concentración y tus horarios. Es la estadística descriptiva de Introducción al AyGD, aprendida con datos tuyos.
- **Mapa de temas.** Cada tema con su estado (pendiente, estudiado o repasado) y qué temas necesita antes, igual que las correlativas.

## Fase 3 (desde marzo): la cursada

- Un espacio por materia: programa, cronograma, entregas, cuenta regresiva a los parciales y notas.
- Estudio en grupo en tiempo real.
- Un lugar para practicar Python dentro de Night, para Elementos de Programación (2.º cuatrimestre). Es pesado: **por confirmar**.
- Un informe automático de la semana.

## Habilidades (skills) y agentes propios

**Habilidades:** se llaman con una barra, como `/material`, o solas cuando lo que pedís coincide con su descripción. Desde el 2026-12-11 están en `.claude/skills/`. Cómo usarlas: [`docs/skills-y-plugins.md`](skills-y-plugins.md).

| Habilidad | Qué hace | Estado |
|---|---|---|
| `/material` | Corre los 9 pasos del protocolo cuando llega algo nuevo: lo guarda, hace el apunte y las preguntas, actualiza el registro y Night, y sube los cambios | Hecha |
| `/apunte <tema>` | Arma un apunte con el formato de siempre: resumen, ejemplo y 5 preguntas con respuestas al final | Hecha |
| `/tutor` | Enseña con preguntas y pistas graduadas; la solución, al final | Hecha |
| `/feynman` | Explicás vos y Claude marca errores, huecos y palabras difíciles | Hecha |
| `/repaso` | La sesión de repaso espaciado del día, en el chat. Las tarjetas se guardan en el repositorio | Hecha, con 10 tarjetas de Lógica I |
| `/sql` | Práctica de SQL con una base de verdad (SQLite) armada con tus carreras | Hecha, con 20 ejercicios |
| `/simulacro` | Arma y corrige un examen de práctica con el estilo del ingreso | Hecha |
| `/semana` | Revisa la semana y ajusta el plan | Pendiente |

**Agentes:** cada uno tiene un solo trabajo y solo las herramientas que necesita. Están en `.claude/agents/` y se usan cuando los pedís.

| Agente | Su trabajo | Estado |
|---|---|---|
| `corrector` | Revisa apuntes y simulacros: resuelve todo de cero y compara | Hecho |
| `verificador` | Controla los datos contra las fuentes oficiales y marca lo que está **por confirmar** | Hecho |
| `bibliotecario` | Propone documentos nuevos para `DOCUMENTOS`, sin libros con derechos de autor | Hecho |
| `tutor-socratico` | Pasó a ser la habilidad `/tutor`: un agente aparte no puede charlar con vos, una habilidad sí | Cambió |
| `guardian-de-privacidad` | Pasó a ser un gancho de git (`.githooks/pre-commit`): revisa cada commit solo, sin gastar uso de Claude | Cambió |

**Ganchos (*hooks*):** acciones automáticas. Desde el 2026-12-11 hay dos:
- al abrir una sesión, Claude recibe la agenda del día y cuántas tarjetas tenés para repasar (`.claude/hooks/inicio.sh`);
- antes de cada commit, el guardián de privacidad frena PDFs, mails personales, DNI, CUIL y links de WhatsApp (`.githooks/pre-commit`).

**Plugin propio:** cuando las habilidades y los agentes funcionen, se empaquetan como un plugin "night", con su catálogo en este mismo repositorio. Así se instalan en cualquier sesión nueva.

## Conectores: cuáles suman

| Conector | Para qué |
|---|---|
| Google Calendar | Bloques de estudio y fechas clave con aviso |
| Gmail | Borradores de mails a las facultades, y ver las respuestas |
| Google Drive | Leer los cuadernillos y las carpetas públicas de las facultades |
| Google Sheets | Práctica de Excel y tus datos de estudio |
| Google Docs | Apuntes que quieras imprimir o compartir |
| Notion | Opcional, si te gusta para tomar notas |
| Spotify | Opcional: música para concentrarte en cada sesión |

Los otros conectores de la cuenta son herramientas de trabajo o de ventas, y para estudiar no suman. **Tener más conectores no es mejor**: cada uno es un acceso más a tus datos.

## Lo que no se puede (o no conviene)

- Entrar a los campus virtuales con tu usuario y contraseña. Nunca pases contraseñas por el chat.
- Ver o escuchar videos: solo se conoce su título.
- Leer el grupo de WhatsApp.
- Las tareas programadas y los agentes consumen el uso de tu plan de Claude.
- Para guardar material de las cátedras, conviene que el repositorio pase a privado (ya está en pendientes).
