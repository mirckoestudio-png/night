# Night

Tu sistema personal para 2027: productividad, estudio y laboratorio de datos, todo en uno.

Night te acompaña cada día:

- **Hoy:** el tema que toca estudiar, con su apunte, tus prioridades y una captura rápida para ideas y tareas.
- **Estudiar:** un cronómetro y un registro de cada sesión: tema, minutos, concentración y qué aprendiste.
- **Cierre:** un ritual de 5 minutos cada noche con Night, tu coach, que te ayuda a elegir las 3 prioridades de mañana.
- **Cerebro:** tus tarjetas de repaso, lo que te cuesta, todos tus apuntes con buscador y tu progreso.
- **Temas:** cada día del plan con un casillero, lo que te quedó pendiente y la línea de tiempo hasta marzo.
- **Carreras:** fechas, trámites pendientes, materias y los documentos de cada carrera.

Todo lo que registrás se guarda en tu cuenta de Claude, en un espacio privado. Más adelante esos datos van a ser tu propia base de datos para practicar SQL, Excel y estadística.

## Cómo está organizado

| Carpeta o archivo | Qué hay |
|---|---|
| `app/index.html` | La estructura: qué hay en cada pantalla |
| `app/estilo.css` | La apariencia: colores, tamaños y disposición |
| `app/plan.js` | El plan de estudio, semana por semana y día por día (solo datos) |
| `app/carreras.js` | Fechas, pendientes, materias y documentos de cada carrera (solo datos) |
| `app/cerebro.js` | Tus tarjetas y tus apuntes. Se arma solo en cada commit: no se edita a mano |
| `app/datos.js` | Guardar y leer tus datos (la "base de datos") |
| `app/ia.js` | Las conversaciones con Claude (los prompts) |
| `app/app.js` | Las pantallas y los botones |
| `docs/plan-2027.md` | La estrategia completa y el calendario hasta marzo |
| `docs/hoja-de-ruta.md` | Lo que se puede sumar a Night y cuándo |
| `docs/diario/` | Un resumen por semana de lo que construimos y aprendiste |
| `estudios/` | El material de cada carrera e ingreso: LAyGD, UNdeC y temas comunes ([tablero](estudios/README.md)). El índice de todos los apuntes está en [`estudios/comun/README.md`](estudios/comun/README.md) |
| `CLAUDE.md` | La memoria de trabajo: Claude la lee al empezar cada sesión |

## Para leer primero

1. [`docs/plan-2027.md`](docs/plan-2027.md): el mapa de todo lo que vas a aprender y el calendario.
2. [`docs/diario/semana-01.md`](docs/diario/semana-01.md): cómo funciona Night por dentro, explicado desde cero.
