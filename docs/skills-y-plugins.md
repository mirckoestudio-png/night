# Habilidades, agentes, ganchos y plugins de Night

- **Fecha:** 2026-12-11
- **Por qué existe:** pediste buscar en internet habilidades y plugins que hagan funcionar mucho mejor este proyecto. Acá está lo que se sumó, cómo se usa y lo que se revisó y no se instaló, con el motivo.

## Primero, qué es cada cosa

| Palabra | Qué es, simple | Dónde vive |
|---|---|---|
| **Habilidad** (*skill*) | Una receta que Claude sigue para una tarea. Se llama con una barra (`/repaso`) o sola, cuando lo que pedís coincide con su descripción | `.claude/skills/<nombre>/SKILL.md` |
| **Agente** (*subagent*) | Un ayudante con un solo trabajo y pocas herramientas. Trabaja aparte y le devuelve un informe a Claude. No charla con vos | `.claude/agents/<nombre>.md` |
| **Gancho** (*hook*) | Algo que pasa solo, sin pedirlo: al abrir una sesión o antes de un commit | `.claude/hooks/` y `.githooks/` |
| **Plugin** | Un paquete con habilidades, agentes y ganchos, para instalar de una vez | Se instala con `/plugin` |
| **Catálogo** (*marketplace*) | Una lista de plugins para instalar | Por ejemplo, el oficial de Anthropic |

## Lo que se sumó

### Habilidades propias (en español y con tus reglas)

| Habilidad | Para qué | Cómo se pide |
|---|---|---|
| `/tutor` | Entender un tema con preguntas y pistas de a una. La solución, al final | "No entiendo…", "explicame…", "/tutor" |
| `/feynman` | Explicás vos, como para alguien de 12 años, y Claude marca errores y huecos | "/feynman", "a ver si lo entendí" |
| `/repaso` | Tarjetas con repaso espaciado. **Tu progreso se guarda en el repositorio**, no se pierde | "/repaso", "qué tengo que repasar" |
| `/sql` | Practicar SQL en una base de datos de verdad, armada con tus carreras y materias | "/sql", "quiero practicar SQL" |
| `/simulacro` | Un examen de práctica con el estilo del ingreso, con tiempo y corrección | "/simulacro", "tomame un examen" |
| `/apunte` | Un apunte con el formato de siempre | "/apunte funciones lineales" |
| `/material` | Los 9 pasos del protocolo cuando llega algo de la facultad | "/material", "me llegó esto de la facu" |

### Agentes

Se usan **cuando los pedís** (por ejemplo: "pasale el apunte al corrector"), porque cada uno gasta uso de tu plan.

| Agente | Qué hace | Qué no puede hacer |
|---|---|---|
| `corrector` | Resuelve de cero cada ejercicio de un apunte o un simulacro y compara con las respuestas. Corre las consultas SQL de verdad | No edita archivos |
| `verificador` | Controla fechas y datos contra las páginas oficiales y marca lo que está **por confirmar** | No edita archivos |
| `bibliotecario` | Propone documentos nuevos para la tarjeta Documentos de Night y deja afuera los libros con derechos de autor | No edita archivos |

### Ganchos

- **Al abrir una sesión** (`.claude/hooks/inicio.sh`): Claude recibe tu agenda de hoy (semana, tema del día, qué hacer, el trámite si hay) y cuántas tarjetas tenés para repasar. Tarda menos de medio segundo y, si algo falla, la sesión arranca igual.
- **Antes de cada commit** (`.githooks/pre-commit`): el **guardián de privacidad**. Como el repositorio es público, frena el commit si encuentra:
  - un PDF, Word, PowerPoint, Excel, ePub o ZIP;
  - un mail que no sea de una universidad (los mails institucionales de la UNSL que son de Gmail están en la lista `.githooks/mails-permitidos.txt`);
  - algo con forma de DNI o CUIL;
  - un link de un grupo de WhatsApp.

  Si es un falso positivo (por ejemplo, un precio grande escrito con puntos, que no es un DNI), se saltea con `git commit --no-verify`. El guardián lo activa solo el gancho de inicio.

### Plugins oficiales de Anthropic

Están anotados en `.claude/settings.json`, del catálogo oficial [`anthropics/claude-plugins-official`](https://github.com/anthropics/claude-plugins-official):

| Plugin | Para qué te sirve |
|---|---|
| `claude-md-management` | Mantiene al día `CLAUDE.md`, que es la memoria del proyecto: la revisa y guarda lo aprendido en cada sesión |
| `playground` | Arma páginas interactivas de un solo archivo para explorar un tema, por ejemplo un mapa de conceptos o un explorador de datos |
| `skill-creator` | Para crear y mejorar nuestras propias habilidades, y medir si funcionan |

Claude Code debería ofrecerte instalarlos la próxima vez que abras el proyecto. Si en las sesiones en la nube no aparecen solos (**por confirmar**), se instalan escribiendo `/plugin` y eligiendo el catálogo `claude-plugins-official`.

## Lo que se revisó y no se instaló

Un plugin puede correr comandos en tu sesión y leer todo el repositorio. Por eso no se instaló nada de la comunidad sin revisarlo, y de lo revisado se tomaron **ideas**, no el código.

| Proyecto | Qué tiene de bueno | Por qué no se instaló | Qué se tomó |
|---|---|---|---|
| [kirilxd/claude-tutor](https://claudepluginhub.com/plugins/kirilxd-claude-tutor) | Repaso espaciado (algoritmo SM-2) y un panel con tu progreso | Guarda el progreso en una carpeta que **se borra** al cerrar cada sesión en la nube, y su panel solo se ve en la computadora donde corre (no en el celular) | El repaso espaciado, en `/repaso`, guardado en el repositorio |
| [RoundTable02/tutor-skills](https://claudemarketplaces.com/skills/roundtable02/tutor-skills/tutor) | Arma una bóveda de estudio y sigue qué conceptos te cuestan | Está en inglés y genera todo para Obsidian, una app aparte que habría que instalar | Seguir lo flojo concepto por concepto: en `/tutor` y `/feynman`, lo flojo se vuelve tarjeta |
| [NeithanT/claude-learn](https://claudepluginhub.com/plugins/neithant-claude-learn) | Modo socrático con pistas | Su gancho **le prohíbe a Claude escribir archivos** fuera de su carpeta: no podría mantener Night ni tus apuntes | Las pistas graduadas de `/tutor` |
| [solumos/socratic](https://github.com/solumos/socratic) | Obliga a Claude a responder solo con preguntas | Lo hace **siempre**, también cuando necesitás un dato rápido o un trámite | La idea, pero solo cuando la pedís (`/tutor`) |
| [btgaskin/studykit](https://github.com/btgaskin/studykit) | Herramientas de estudio | Nadie lo usa todavía (0 estrellas), así que no hay cómo saber si anda bien | Nada |
| [wgong/sqlite-mcp-server](https://github.com/wgong/sqlite-mcp-server) y otros servidores de SQLite | Conectan Claude a una base de datos | No hace falta: Python ya trae SQLite, y así no se suma un programa externo | La consola `/sql` usa ese SQLite de Python |
| `learning-output-style` y `explanatory-output-style` (oficiales) | Claude explica más y te pide escribir partes del código | Cambian **todas** las respuestas, también las de mantenimiento, y gastan más uso | Si los querés probar, se activan con `/plugin` y se sacan igual |
| `duckdb-skills` (oficial) | Analizar archivos de datos grandes | DuckDB no está instalado en este entorno, y para el ingreso no hace falta | Queda para la Fase 2, para estadística |
| [anthropics/skills](https://github.com/anthropics/skills) (Excel, PDF, Word, PowerPoint) | Leer y crear esos archivos | Ya están disponibles en tu cuenta | La de Excel sirve para las semanas 1 a 4 del plan |

## Cómo probar cada cosa sin Claude

Desde la raíz del repositorio:

```bash
python3 .claude/skills/repaso/repaso.py resumen
```

```bash
python3 .claude/skills/sql/consultar.py --tablas
```

```bash
python3 .claude/skills/sql/consultar.py "SELECT sigla, nombre FROM carreras;"
```

```bash
bash .claude/hooks/inicio.sh
```

## Lo que sigue

- `/semana`: revisar la semana y ajustar el plan.
- Empaquetar todo esto como un plugin "night", con su catálogo en este mismo repositorio, para instalarlo en cualquier sesión nueva.
- Que Night muestre las tarjetas de repaso en el celular (Fase 1 de la [hoja de ruta](hoja-de-ruta.md)). Hoy se repasan en el chat de Claude.

## Fuentes (consultadas el 2026-12-11)

- Catálogo oficial de Anthropic: https://github.com/anthropics/claude-plugins-official
- Habilidades oficiales de Anthropic: https://github.com/anthropics/skills
- Listas de la comunidad: https://github.com/travisvn/awesome-claude-skills y https://github.com/ComposioHQ/awesome-claude-skills
- Catálogos de la comunidad: https://claudemarketplaces.com/plugins/category/education y https://claudepluginhub.com
- Los proyectos de la tabla, cada uno en su link.
- Usar Claude Code con SQLite: https://www.deployhq.com/blog/using-claude-code-with-sqlite-prototype-queries-locally
