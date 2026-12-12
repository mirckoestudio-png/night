# Semana 1: cómo funciona Night por dentro

Esta semana construimos la primera versión de Night. Este diario te explica cómo funciona, desde cero. No hace falta que entiendas todo hoy: volvé a leerlo durante la semana.

## 1. Una página web tiene tres capas

| Capa | Archivo | Qué hace | Comparación |
|---|---|---|---|
| **HTML** | `index.html` | La estructura: qué hay en la pantalla (títulos, botones, campos de texto) | El esqueleto |
| **CSS** | `estilo.css` | La apariencia: colores, tamaños, cómo se acomoda todo | La ropa |
| **JavaScript** | los `.js` | El comportamiento: qué pasa cuando tocás un botón | Los músculos |

Abrí `index.html` y buscá `<section id="v-hoy"`. Ahí empieza la pantalla **Hoy**. Cada pantalla es una `<section>`, y `app.js` muestra una a la vez según la pestaña que tocaste.

## 2. Los archivos de JavaScript

Separamos el código por responsabilidad, como se hace en proyectos profesionales:

- **`plan.js`**: solo datos. Las semanas del plan y los días de la semana 1. Si querés cambiar qué estudiás un día, se cambia acá.
- **`carreras.js`**: solo datos, como `plan.js`. Las fechas, el ingreso, las materias y los contactos de tus carreras (se sumó el 2026-12-11).
- **`datos.js`**: guardar y leer. Es la puerta a tu base de datos.
- **`ia.js`**: las conversaciones con Claude. Acá están los *prompts*.
- **`app.js`**: las pantallas y los botones. Usa a todos los demás.

## 3. Tus datos ya son una base de datos

Night guarda todo en tu cuenta de Claude, en un espacio privado. Aunque no usa SQL todavía, ya está organizado como una base de datos:

- una **colección** es una **tabla**,
- un **documento** es una **fila**,
- cada **campo** es una **columna**.

Estas son tus tablas por ahora:

**`estudio`**: una fila por sesión de estudio.

| fecha | tema | minutos | concentracion | nota | creado |
|---|---|---|---|---|---|
| 2026-12-11 | Lógica | 45 | 4 | Las proposiciones son frases verdaderas o falsas. | 1797022800000 |

**`prioridades`**: una fila por prioridad, con la fecha del día para el que es.

| fecha | texto | hecha | orden | origen |
|---|---|---|---|---|
| 2026-12-12 | Hacer las tablas de verdad | false | 0 | cierre |

**`capturas`**: ideas, tareas y notas (`fecha`, `texto`, `tipo`, `hecha`).

**`cierres`**: una fila por día. Su id es la fecha, así no puede haber dos cierres el mismo día (`energia`, `animo`, `sueno_horas`, `relato`, `conversacion`, `resumen`).

Dos detalles de especialista que ya están aplicados:

- **Las fechas van como `AAAA-MM-DD`.** Es el formato estándar de las bases de datos y tiene una ventaja: ordenarlo como texto lo ordena por fecha.
- **`creado` es un número enorme:** la cantidad de milisegundos desde el 1 de enero de 1970. Así guardan el tiempo casi todas las computadoras.

## 4. Cómo Night habla con Claude

Claude **no recuerda nada** entre una conversación y otra. Por eso, en cada cierre, Night le manda todo junto:

1. **Quién sos** (`QUIEN_SOS` en `ia.js`): tus carreras, el ingreso, tu objetivo.
2. **Cómo tiene que responder** (`REGLAS_COACH`): en rioplatense, máximo 120 palabras, sin frases vacías, terminando con una pregunta o una sugerencia.
3. **Tus datos de hoy** (`contextoDelDia()` en `app.js`): minutos, prioridades, energía y los últimos 5 cierres.
4. **La charla** hasta ese momento.

Ese texto se llama **prompt**. Escribir buenos prompts es una habilidad: fijate que las reglas son concretas ("máximo 120 palabras") y no vagas ("sé breve").

Para proponer las prioridades, Night le pide a Claude la respuesta en **JSON**, un formato de datos que un programa puede leer sin ambigüedad:

```json
{ "resumen": "Día sólido de lógica con energía media.",
  "prioridades": ["Hacer las tablas de verdad", "Estudiar 60 minutos", "Ordenar el escritorio"] }
```

Y aunque lo pidamos bien, el código **revisa** lo que llega antes de usarlo. Regla de oro con datos: nunca confíes ciegamente en lo que viene de afuera.

## 5. La luna

La luna del encabezado es tu progreso del día:

- 40 % por tus prioridades cumplidas,
- 40 % por tu estudio (90 minutos = completo),
- 20 % por hacer el cierre.

Es una **métrica compuesta**: varias medidas combinadas con pesos. En la carrera vas a ver muchas, como índices de satisfacción o de rendimiento.

## 6. Para pensar esta semana

No hace falta escribir código. Son preguntas para entender lo que construimos y prepararte para la semana 2:

1. **Lógica.** En `app.js`, buscá la función `progresoDelDia`. Si cumpliste 2 de 3 prioridades, estudiaste 45 minutos y no hiciste el cierre, ¿cuánto se ilumina la luna? (Respuesta abajo.)
2. **Datos.** Mirá la tabla `estudio`. La columna `tema` repite "Lógica" en muchas filas. ¿Qué problema podría traer eso si un día querés renombrar el tema? Esta es la pregunta que responde la normalización, en la semana 2.
3. **Modelado.** En un papel, anotá qué "cosas" existen en Night (sesiones, temas, días, prioridades…) y cómo se relacionan entre sí. Por ejemplo: "un día tiene muchas sesiones". Es tu primer borrador de diagrama entidad-relación.
4. **Prompts.** Leé `REGLAS_COACH` en `ia.js`. Si después de unos días querés que Night sea más exigente, o más suave, ¿qué línea cambiarías? Contámelo y lo cambiamos juntos.

## 7. La pestaña Carreras (2026-12-11)

Querías una página para ver tus carreras desde el celular, el trabajo y la laptop. Un *localhost* (una página que corre en tu propia computadora) solo se ve en esa computadora. Por eso la sumamos a Night, que ya abre en cualquier dispositivo con tu cuenta de Claude y es privada.

Tiene tres vistas: **LAyGD**, **UNdeC** y **Comparar**. En cada carrera hay fechas con los días que faltan, una lista de "Qué tenés que hacer", el ingreso, las materias año por año y los contactos.

Lo que marcás se guarda en una tabla nueva, **`carreras`**, con dos tipos de filas:

| id | carrera | hecha | texto | propia |
|---|---|---|---|---|
| laygd-preinscripcion | laygd | true | | |
| id47 | laygd | false | Preguntar por la beca | true |

- Los pendientes que vienen de `carreras.js` usan un **id elegido por nosotros** (`laygd-preinscripcion`). Así, marcarlo dos veces pisa la misma fila en vez de crear otra. Es la misma idea que la fecha como id de `cierres`. En SQL se llama **clave natural**.
- Las tareas que agregás vos reciben un **id automático** que inventa la base (`id47`). En SQL se llama **clave subrogada**, y es lo que hace un `AUTO_INCREMENT`.

Pregunta para pensar: si mañana cambiamos el texto de un pendiente en `carreras.js` pero dejamos su id, ¿se pierde lo que ya marcaste? (Respuesta abajo.)

## 8. Documentos, con buscador (2026-12-11)

En Carreras, cada carrera tiene ahora una tarjeta **Documentos**: todos los links de los sitios (exámenes de ingresos anteriores, guías, programas, clases), agrupados y con un buscador.

El buscador hace tres cosas, y las tres existen también en SQL:

1. **No le importan las mayúsculas ni las tildes.** Antes de comparar, pasa todo a minúsculas y le saca las tildes: "LÓGICA" y "logica" quedan iguales. En una base de datos, esa regla se llama **collation** (intercalación): dice cuándo dos textos cuentan como iguales.
2. **Busca un pedazo del texto**, no el texto entero. Es lo que en SQL hace `LIKE '%examen%'`: el `%` significa "cualquier cosa antes o después".
3. **Con varias palabras, pide que estén todas.** "calculo video" muestra solo lo que tiene las dos palabras. En SQL sería `WHERE texto LIKE '%calculo%' AND texto LIKE '%video%'`.

Pregunta para pensar: si buscaras con `OR` en vez de `AND`, ¿te aparecerían más documentos o menos? (Respuesta abajo.)

## 9. Habilidades, agentes y ganchos (2026-12-11)

Claude ahora tiene recetas propias para estudiar con vos: `/tutor`, `/feynman`, `/repaso`, `/sql`, `/simulacro`, `/apunte` y `/material`. La explicación completa está en [`docs/skills-y-plugins.md`](../skills-y-plugins.md). Tres ideas de cómo están hechas:

1. **Las tarjetas de repaso son una tabla.** Cada tarjeta es una fila con columnas: `id`, `tema`, `pregunta`, `respuesta`, `caja` y `proxima` (la fecha en que vuelve). "Qué tengo que repasar hoy" es, en SQL, `SELECT * FROM tarjetas WHERE proxima <= '2026-12-12'`. Por eso las fechas van como AAAA-MM-DD: así, ordenar el texto es lo mismo que ordenar las fechas.
2. **La consola de SQL usa SQLite**, la base de datos que tienen adentro casi todos los celulares. Cada vez que corrés una consulta, arma la base de cero con `estudios/sql/datos.sql`. Así podés borrar todo sin miedo.
3. **El guardián de privacidad busca patrones**, no entiende el texto. Busca "uno o dos números, punto, tres números, punto, tres números", que es la forma de un DNI. Por eso a veces se equivoca: un precio grande escrito con puntos tiene la misma forma, y también lo frena. A eso se le llama **falso positivo**.

Pregunta para pensar: si una tarjeta está en la caja 2 (vuelve a los 7 días) y la contestás bien, ¿cuándo vuelve? (Respuesta abajo.)

## 10. Rediseño, parte 1: la base (2026-12-11)

Elegiste mantener la noche y la luna, pero con más orden, y que Night ande igual de bien en el celular y en la computadora. La base cambia las 6 pestañas a la vez:

1. **Todo usa el mismo ancho.** En `estilo.css` hay una **variable**, `--ancho`, que funciona como una celda de Excel a la que otras celdas apuntan: el encabezado, las pestañas, los avisos y las tarjetas leen ese valor. Si cambia, todo se mueve junto y nada queda desalineado.
2. **Dos columnas en la computadora.** Una **media query** es una regla que solo vale si la pantalla mide cierto ancho o más. Desde 1000 px, `--ancho` pasa de 760 a 1120 px y las vistas con la clase `dos` ponen sus tarjetas de a pares. Las tarjetas con la clase `ancho` (por ejemplo, Documentos) ocupan toda la fila.
3. **La luna se ve aunque esté vacía,** y al lado aparece el porcentaje del día. Es la misma cuenta de la sección 5.
4. **Las pestañas tienen ícono.** En el celular el ícono va arriba del nombre, así entran las 6 aunque la pantalla mida 360 px.

**Paso 2, Hoy.** Lo primero que ves es lo que te toca estudiar. No hizo falta tocar el código que arma la pantalla: solo se movió la tarjeta en `index.html`. Es una ventaja de separar la **estructura** (`index.html`), la **apariencia** (`estilo.css`) y el **comportamiento** (`app.js`): cada cambio toca un solo archivo.

**Paso 3, Plan.** La tabla pasó a ser una línea de tiempo. Cada semana es un `<details>`: un elemento de HTML que ya sabe abrirse y cerrarse solo, sin programar nada. Las etapas (bases, cuadernillo, simulacro, ingreso y transición) se guardan en `plan.js` con una sola columna útil, `desde`: la etapa termina donde empieza la siguiente. Es la misma idea que en una base de datos: no guardar dos veces un dato que se puede calcular.

**Paso 4, Carreras.** La tarjeta de la próxima fecha no guarda nada nuevo: busca en la lista de fechas la primera que todavía no pasó y cuenta los días. Es como un `SELECT ... WHERE hasta >= hoy ORDER BY desde LIMIT 1`. Y las secciones que abrís se recuerdan en un **conjunto** (`Set`): una lista sin repetidos, donde solo importa si algo está o no está.

Pregunta para pensar: si mañana queremos que el contenido mida 1000 px en lugar de 1120, ¿cuántas líneas de `estilo.css` hay que cambiar? (Respuesta abajo.)

## 11. Temas y Cerebro (2026-12-12)

**Temas: lo que no hiciste no se pierde.** Antes, Night te mostraba solo el tema de hoy: si ayer no hiciste Lógica I, desaparecía. Ahora cada día del plan tiene una fila en la tabla `temas`, con la fecha como id y si está hecho. Lo pendiente sale de una consulta, no se guarda: "los días que ya llegaron y no están hechos, del más viejo al más nuevo". En SQL sería `SELECT fecha FROM plan WHERE fecha <= hoy AND fecha NOT IN (SELECT fecha FROM temas WHERE hecho) ORDER BY fecha`. Por eso la tarjeta de Hoy te da primero lo más viejo: Lógica II se apoya en Lógica I.

**Cerebro: tus tarjetas, tus documentos y tu progreso.** Hay un archivo nuevo, `app/cerebro.js`, que se arma solo en cada commit que toca `estudios/` (lo hace el guardián, con `.claude/hooks/cerebro.js`). Lleva tus tarjetas y tus documentos `.md`. Así, Claude y Night leen el mismo cerebro.

Lo difícil fue esto: las tarjetas viven en el repositorio, pero vos contestás en Night, que no puede escribir en el repositorio. La solución es la misma que usan los bancos con los movimientos:

1. El **saldo** es el mazo del repositorio: cada tarjeta con su caja y su próxima fecha.
2. Cada vez que contestás en Night se guarda un **movimiento** en la tabla `repasos`: qué tarjeta, qué día y si fue bien, duda o mal, con `sync: false` ("todavía no pasó al saldo").
3. Night calcula lo que ves sumando los movimientos al saldo, en orden.
4. Cuando hacés `/repaso` con Claude, Claude pasa esos movimientos al mazo, republica Night y los marca `sync: true`, para no contarlos dos veces.

"Lo que te cuesta" es otra consulta: contar, por tarjeta, cuántas veces fue duda o mal. En SQL: `SELECT tarjeta, COUNT(*) FROM repasos WHERE resultado <> 'bien' GROUP BY tarjeta ORDER BY 2 DESC`. Tu progreso (lo que antes era la pestaña Semana) está abajo de todo.

Pregunta para pensar: si contestás una tarjeta en Night y Claude la marca `sync: true` **antes** de republicar, ¿qué ves en Night hasta que se republica? (Respuesta abajo.)

## Glosario

| Palabra | Qué significa |
|---|---|
| **Variable** | Un nombre que guarda un valor, como `minutos = 45` |
| **Función** | Un bloque de código con nombre que hace una tarea, como `progresoDelDia()` |
| **Base de datos** | Un lugar organizado donde se guardan datos para consultarlos después |
| **Tabla / fila / columna** | Cómo se organizan los datos: cada fila es un registro y cada columna un dato |
| **Prompt** | El texto con instrucciones y datos que se le manda a una IA |
| **JSON** | Un formato de texto para intercambiar datos entre programas |
| **API** | La forma en que un programa le pide algo a otro |
| **Habilidad (skill)** | Una receta escrita que Claude sigue para una tarea, como `/repaso` |
| **Gancho (hook)** | Algo que pasa solo en un momento fijo, como antes de cada commit |
| **Falso positivo** | Cuando un control avisa de un problema que en realidad no existe |
| **Variable (de CSS)** | Un valor con nombre, como `--ancho`, que muchas reglas usan. Se cambia en un solo lugar |
| **Media query** | Una regla de estilo que solo vale en pantallas de cierto tamaño |
| **Saldo y movimientos** | Guardar el estado de algo una vez y, aparte, cada cambio. El estado actual es el saldo más los movimientos |
| **Sincronizar** | Pasar los cambios de un lugar a otro para que los dos digan lo mismo |

---

*Respuesta de la sección 11:* la tarjeta como estaba antes de contestarla. Night ya no suma ese movimiento (dice `sync: true`), pero el mazo publicado todavía es el viejo. Por eso primero se republica y después se marca.

*Respuesta de la sección 10:* una sola: la línea de `--ancho` dentro de la media query. Para eso sirven las variables.

*Respuesta de la sección 9:* sube a la caja 3, que espera 14 días.

*Respuesta de la sección 8:* más. Con `OR` alcanza con que aparezca una de las palabras: entrarían todos los de cálculo y todos los videos.

*Respuesta de la sección 7:* no. La fila guarda el id y si está hecha, no el texto. Por eso el id no se cambia nunca y el texto sí.

*Respuesta de la pregunta 1:* 0,4 × (2/3) + 0,4 × (45/90) + 0,2 × 0 = 0,267 + 0,2 + 0 ≈ **47 %**.
