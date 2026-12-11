# Night

Tu sistema personal para 2027: productividad, estudio y laboratorio de datos, todo en uno.

Night te acompaña cada día:

- **Hoy:** tus prioridades, el tema que toca estudiar y una captura rápida para ideas y tareas.
- **Estudiar:** un cronómetro y un registro de cada sesión: tema, minutos, concentración y qué aprendiste.
- **Cierre:** un ritual de 5 minutos cada noche con Night, tu coach, que te ayuda a elegir las 3 prioridades de mañana.
- **Semana:** tus minutos de estudio, temas, racha de cierres, energía y sueño.
- **Plan:** la ruta de preparación de diciembre a febrero.

Todo lo que registrás se guarda en tu cuenta de Claude, en un espacio privado. Más adelante esos datos van a ser tu propia base de datos para practicar SQL, Excel y estadística.

## Cómo está organizado

| Carpeta o archivo | Qué hay |
|---|---|
| `app/index.html` | La estructura: qué hay en cada pantalla |
| `app/estilo.css` | La apariencia: colores, tamaños y disposición |
| `app/plan.js` | El plan de estudio (solo datos) |
| `app/datos.js` | Guardar y leer tus datos (la "base de datos") |
| `app/ia.js` | Las conversaciones con Claude (los prompts) |
| `app/app.js` | Las pantallas y los botones |
| `docs/plan-2027.md` | La estrategia completa para convertirte en especialista en bases de datos |
| `docs/diario/` | Un resumen por semana de lo que construimos y aprendiste |
| `estudios/` | El material de cada carrera e ingreso: LAyGD, UNdeC y temas comunes ([tablero](estudios/README.md)) |
| `CLAUDE.md` | La memoria de trabajo: Claude la lee al empezar cada sesión |

## Para leer primero

1. [`docs/plan-2027.md`](docs/plan-2027.md): el mapa de todo lo que vas a aprender y el calendario.
2. [`docs/diario/semana-01.md`](docs/diario/semana-01.md): cómo funciona Night por dentro, explicado desde cero.
