# SQL I: SELECT, FROM, WHERE, ORDER BY, LIMIT y LIKE

- **Carreras:** las tres. LAyGD: Laboratorio de Datos (2.º año). UNdeC: Bases de Datos I (1.er año de las dos tecnicaturas).
- **Fuente:** elaboración propia para Night, a partir del plan (semana 3) y de la base de práctica de `estudios/sql/` (las consultas de este apunte se probaron ahí el 2026-12-12). Para leer más: [la documentación de SELECT de SQLite](https://www.sqlite.org/lang_select.html) (en inglés) y [SQLBolt](https://sqlbolt.com/), ejercicios interactivos (en inglés).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** del 25 al 30 de diciembre. Ejercicios: niveles 1 y 2 de [`ejercicios.md`](../../sql/ejercicios.md)

## En palabras simples

**SQL** es el idioma para pedirle datos a una base de datos. No le decís *cómo* buscar: le decís *qué* querés, y la base se arregla. Cada pedido es una **consulta**.

Una consulta se arma como una frase: "mostrame **estas columnas** (`SELECT`) **de esta tabla** (`FROM`) **solo las filas que cumplen esto** (`WHERE`), **en este orden** (`ORDER BY`), **y solo las primeras tantas** (`LIMIT`)".

El `WHERE` usa la lógica de la semana 1 (`AND`, `OR`, `NOT`) y los conjuntos: cada condición elige un subconjunto de filas.

## Conceptos clave

- **SELECT columnas:** qué columnas mostrar. `*` significa "todas".
- **FROM tabla:** de qué tabla.
- **WHERE condición:** qué filas. Comparadores: `=`, `<>` (distinto), `<`, `>`, `<=`, `>=`.
- **Texto entre comillas simples:** `WHERE area = 'Lógica'`. Los números van sin comillas. Con `=`, las mayúsculas importan: `'lógica'` no encuentra `'Lógica'`.
- **AND, OR, NOT:** combinan condiciones. El `AND` se resuelve **antes** que el `OR`, como la multiplicación antes que la suma. Ante la duda, paréntesis.
- **ORDER BY columna:** ordena. `ASC` (de menor a mayor) es lo que hace si no decís nada; `DESC` es de mayor a menor. Se puede ordenar por varias columnas: `ORDER BY anio, nombre`.
- **LIMIT n:** muestra solo las primeras n filas. Tiene sentido después de un `ORDER BY`.
- **LIKE con comodines:** `%` es "cualquier cantidad de caracteres, incluso ninguno" (letras, espacios o números) y `_` es "exactamente un carácter". `LIKE 'Intro%'` encuentra lo que empieza con "Intro". En SQLite, `LIKE` no distingue mayúsculas de minúsculas (salvo en letras con tilde).
- **Punto y coma:** termina la consulta.
- **Orden de escritura y orden real:** se escribe SELECT → FROM → WHERE → ORDER BY → LIMIT, pero la base lo hace así: **FROM → WHERE → SELECT → ORDER BY → LIMIT**. Primero agarra la tabla, después filtra, después elige columnas, después ordena y al final corta.

## Un ejemplo

En la base de práctica, la tabla `sesiones` tiene sesiones de estudio inventadas. Pregunta: "¿qué sesiones de Lógica entendí bien (comprensión 4 o más)? De la más larga a la más corta".

```sql
SELECT fecha, tema, minutos
FROM sesiones
WHERE area = 'Lógica' AND comprension >= 4
ORDER BY minutos DESC;
```

Resultado:

| fecha | tema | minutos |
|---|---|---|
| 2026-12-11 | Proposiciones | 45 |
| 2026-12-13 | Repaso Feynman | 40 |
| 2026-12-16 | Repaso de tablas de verdad | 15 |

Paso a paso, en el orden real: toma `sesiones` (13 filas), se queda con las de Lógica **y** comprensión de 4 o más (3 filas), elige 3 columnas y las ordena por minutos, de mayor a menor.

## Para qué te sirve

- Es lo primero que se aprende en Laboratorio de Datos (LAyGD) y en Bases de Datos I (UNdeC), y lo que más se usa en cualquier trabajo con datos.
- Filtrar y ordenar en Excel es lo mismo: el `WHERE` es el filtro y el `ORDER BY` es "ordenar".
- En enero vienen `GROUP BY` (semana 4) y `JOIN` (semana 5), que se apoyan en todo esto.

## Preguntas de práctica

1. ¿Qué devuelve `SELECT * FROM carreras;`?
2. ¿Por qué `WHERE anio = 1 AND anio = 2` no devuelve ninguna fila? ¿Qué querías escribir?
3. ¿Qué encuentra `LIKE 'Intro%'`? ¿Y `LIKE '%Datos%'`?
4. En una tabla imaginaria de personas (no está en la base de práctica), ¿qué diferencia hay entre `WHERE edad > 18 AND ciudad = 'San Luis' OR ciudad = 'Chilecito'` y la misma condición con paréntesis en `(ciudad = 'San Luis' OR ciudad = 'Chilecito')`?
5. Escribí la consulta que muestra el nombre y el año de las materias de la carrera 3 (Desarrollo Web) que son de la familia 'Programación', ordenadas por año y después por nombre. Probala con "/sql": tienen que salir 5.

---

## Respuestas

1. Todas las columnas y todas las filas de la tabla `carreras`: las 3 carreras, con su id, sigla, nombre, universidad, modalidad, cuatrimestres y cantidad de materias.
2. Porque ninguna materia puede ser de 1.er año **y** de 2.º año a la vez: el `AND` pide las dos cosas en la misma fila. Lo que querías es `WHERE anio = 1 OR anio = 2` (o `WHERE anio IN (1, 2)`).
3. `'Intro%'` encuentra lo que **empieza** con "Intro" (en la base de práctica: Introducción al Álgebra e Introducción al Análisis y Gestión de Datos). `'%Datos%'` encuentra lo que **contiene** "Datos" en cualquier lugar.
4. Sin paréntesis, el `AND` va primero: trae a las personas mayores de 18 de San Luis **más** a todas las de Chilecito, tengan la edad que tengan. Con paréntesis trae solo a las personas mayores de 18 que viven en alguna de las dos ciudades.
5. Una forma:

   ```sql
   SELECT nombre, anio
   FROM materias
   WHERE carrera_id = 3 AND familia = 'Programación'
   ORDER BY anio, nombre;
   ```

   Salen Algoritmos y Estructura de Datos y Programación Orientada a Objetos (1.er año), y Desarrollo Móvil, Diseño de Aplicaciones Web I y Diseño de Aplicaciones Web II (2.º año).
