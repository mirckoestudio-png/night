# SQL II: contar y resumir con COUNT, SUM, AVG, GROUP BY y HAVING

- **Carreras:** las tres. LAyGD: Laboratorio de Datos (2.º año) y las materias de estadística. UNdeC: Bases de Datos I (1.er año de las dos tecnicaturas).
- **Fuente:** elaboración propia para Night. Base: las fichas 07 ([funciones de agregación](https://thesqlbooklet.com/es/referencia/aggregate-functions/)) y 08 ([GROUP BY y HAVING](https://thesqlbooklet.com/es/referencia/group-by-having/)) de The SQL Booklet, en español, consultadas el 2026-12-12 (el sitio lo pasó la persona ese día). The SQL Booklet usa SQL Server; acá todo está adaptado a SQLite, y las consultas se probaron en la base de práctica de `estudios/sql/` el 2026-12-12.
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 4 (del 1 al 7 de enero). Ejercicios: nivel 3 de [`ejercicios.md`](../../sql/ejercicios.md) (del 10 al 15). Antes conviene repasar el [apunte de SQL I](2026-12-25_sql-select-where-order-by.md).

## En palabras simples

Hasta ahora, cada consulta devolvía **filas**: "mostrame estas sesiones". Ahora vas a pedir **resúmenes**: "¿cuántas sesiones hay?", "¿cuántos minutos en total?", "¿cuál fue la más larga?".

Para eso están las **funciones de agregación**: toman muchas filas y devuelven **un solo número**. Si usás una sin agrupar, toda la tabla (o lo que dejó pasar el `WHERE`) se resume en una sola fila.

**GROUP BY** reparte las filas en grupos antes de resumir, igual que separar las fotocopias en pilas por materia y contar cada pila. Así obtenés un resumen **por cada grupo**: minutos por área, materias por carrera.

**HAVING** filtra esos grupos ya resumidos: "quedate solo con las pilas que tienen más de 6 hojas". El `WHERE` no puede hacerlo, porque trabaja antes de que existan las pilas.

## Conceptos clave

- **COUNT(\*):** cuenta filas, todas.
- **COUNT(columna):** cuenta solo las filas donde esa columna **tiene un valor**: las vacías (`NULL`) no cuentan.
- **COUNT(DISTINCT columna):** cuenta los valores distintos. En la tabla `sesiones` hay 13 filas, pero 3 áreas distintas.
- **SUM, AVG, MIN y MAX:** suma, promedio, mínimo y máximo.
- **NULL:** un dato que falta. No es cero ni texto vacío. **Todas las funciones, menos `COUNT(*)`, saltean los NULL.** A veces eso es lo que querés y a veces esconde datos que faltan.
- **GROUP BY columna:** junta en un mismo grupo las filas que tienen el mismo valor en esa columna. Con dos columnas (`GROUP BY carrera_id, anio`), cada combinación es un grupo: el resumen se vuelve más detallado.
- **La regla de oro del GROUP BY:** en el `SELECT` solo pueden ir las columnas del `GROUP BY` y las funciones de agregación. Cualquier otra columna puede tener varios valores dentro de un mismo grupo, y la base no sabe cuál mostrar.
- **HAVING condición:** filtra grupos, y puede usar funciones de agregación: `HAVING COUNT(*) > 6`.
- **WHERE o HAVING:** el `WHERE` filtra **filas** antes de agrupar y el `HAVING` filtra **grupos** después. Si la condición no usa una función de agregación, va en el `WHERE`.
- **El orden real se alarga:** **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT**. Se escribe en el orden SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY y LIMIT.
- **ROUND(valor, 1):** redondea a un decimal. Sirve para mostrar promedios prolijos.

### Diferencias con SQL Server, por si leés The SQL Booklet

| Situación | SQLite (la base de práctica) | SQL Server (The SQL Booklet) |
|---|---|---|
| Una columna en el SELECT que no está en el GROUP BY | No da error: muestra el valor de una fila cualquiera del grupo. Es una trampa | Da error |
| `AVG` de números enteros | Da decimales: el promedio de 3, 3 y 4 da 3.33 | Da un entero y corta los decimales: el mismo promedio da 3 |
| Usar el alias en el `HAVING` (`HAVING cantidad > 6`) | Funciona | Da error: hay que repetir `COUNT(*)` |

Para no tener problemas en ninguna base: respetá la regla de oro y en el `HAVING` repetí la función en vez de usar el alias.

## Un ejemplo

### 1. Un resumen de toda la tabla

```sql
SELECT COUNT(*) AS sesiones,
       COUNT(comprension) AS con_nota,
       MIN(minutos) AS mas_corta,
       MAX(minutos) AS mas_larga
FROM sesiones;
```

| sesiones | con_nota | mas_corta | mas_larga |
|---|---|---|---|
| 13 | 11 | 15 | 60 |

Hay 13 sesiones, pero solo 11 tienen nota de comprensión: 2 quedaron vacías (`NULL`).

### 2. Un resumen por grupo

"¿Cuántas sesiones hubo de cada área, y qué tan bien las entendí en promedio?"

```sql
SELECT area,
       COUNT(*) AS sesiones,
       ROUND(AVG(comprension), 1) AS promedio
FROM sesiones
GROUP BY area
ORDER BY promedio DESC;
```

| area | sesiones | promedio |
|---|---|---|
| Conjuntos | 3 | 4.5 |
| Lógica | 6 | 3.3 |
| Excel | 4 | 3.0 |

### 3. WHERE, GROUP BY y HAVING juntos

"¿Qué carreras tienen más de 6 materias de 1.er año?"

```sql
SELECT carrera_id, COUNT(*) AS materias
FROM materias
WHERE anio = 1
GROUP BY carrera_id
HAVING COUNT(*) > 6;
```

| carrera_id | materias |
|---|---|
| 2 | 8 |
| 3 | 8 |

Paso a paso, en el orden real:

1. **FROM:** toma la tabla `materias` entera.
2. **WHERE:** se queda con las de 1.er año (22 filas).
3. **GROUP BY:** las reparte en 3 pilas, una por carrera: la 1 (LAyGD) tiene 6, la 2 (Ciencia de Datos) tiene 8 y la 3 (Desarrollo Web) tiene 8.
4. **HAVING:** descarta la pila de la carrera 1, porque 6 no es más que 6.
5. **SELECT:** muestra una fila por cada pila que quedó.

## Para qué te sirve

- **Excel, en la misma semana 4:** una **tabla dinámica** es un `GROUP BY` con el mouse. Lo que ponés en "Filas" es el `GROUP BY`; lo que ponés en "Valores" ("Suma de minutos", "Cuenta de tema") son las funciones de agregación; los filtros de la tabla dinámica se parecen al `WHERE`. Si entendés uno, entendés el otro.
- **Estadística:** el promedio, el mínimo y el máximo son las primeras **medidas resumen** de cualquier materia de estadística de la LAyGD. `AVG` es la media.
- **El trabajo con datos:** casi todos los informes son "cuánto hay de cada cosa": ventas por mes, inscriptos por carrera, horas por materia. Eso es `GROUP BY`.
- **Lo que viene:** en la semana 5 llega `JOIN`, para mostrar la sigla de la carrera en vez del número (`carrera_id`).

## Preguntas de práctica

1. En la tabla `sesiones`, ¿cuánto da `COUNT(*)` y cuánto `COUNT(comprension)`? ¿Por qué no dan lo mismo?
2. Explicalo con tus palabras: ¿por qué `WHERE COUNT(*) > 6` da error y hay que escribir `HAVING COUNT(*) > 6`?
3. Excel tiene 4 sesiones con notas 4, vacía, 3 y 2. ¿Por qué la comprensión promedio da 3.0 y no 2.25 (9 dividido 4)?
4. Esta consulta funciona en SQLite, pero da error en SQL Server:

   ```sql
   SELECT area, tema, COUNT(*) FROM sesiones GROUP BY area;
   ```

   ¿Qué problema tiene? Si querías contar las sesiones de cada área, ¿cómo la arreglás?
5. Escribí la consulta que muestra, para la carrera 2 (Ciencia de Datos), cuántas materias hay de cada familia, solo las familias con 2 materias o más, de la que tiene más a la que tiene menos. Probala con "/sql": tienen que salir 4 familias.

---

## Respuestas

1. `COUNT(*)` da 13 y `COUNT(comprension)` da 11. `COUNT(*)` cuenta filas; `COUNT(comprension)` cuenta solo las filas que tienen la nota cargada, y hay 2 sesiones sin nota (`NULL`).
2. Porque el `WHERE` trabaja **antes** de agrupar: en ese momento cada fila está suelta y todavía no hay grupos que contar. El `HAVING` trabaja **después** del `GROUP BY`, cuando cada grupo ya tiene su cuenta hecha.
3. Porque `AVG` saltea el `NULL`: suma las 3 notas que existen (4 + 3 + 2 = 9) y divide por 3, no por 4. Ojo: si en esa sesión no entendiste nada y te olvidaste de anotarlo, el promedio te queda más alto de lo real. Por eso conviene revisar cuántos `NULL` hay antes de confiar en un promedio.
4. El `tema` no está en el `GROUP BY` ni dentro de una función. Cada área tiene varios temas, así que no hay un único tema para mostrar por grupo: SQLite muestra uno cualquiera (en Lógica muestra "Proposiciones", que no significa nada especial), y SQL Server directamente se niega. Para contar sesiones por área, sacá el tema: `SELECT area, COUNT(*) FROM sesiones GROUP BY area;`. Si lo agregás al `GROUP BY` (`GROUP BY area, tema`), la consulta funciona, pero cambia la pregunta: cuenta por cada combinación de área y tema, y acá cada una aparece una sola vez.
5. Una forma:

   ```sql
   SELECT familia, COUNT(*) AS cantidad
   FROM materias
   WHERE carrera_id = 2
   GROUP BY familia
   HAVING COUNT(*) >= 2
   ORDER BY cantidad DESC;
   ```

   Salen Inteligencia artificial (7), Bases de datos (3), y Ética y proyecto y Matemática (2 cada una; entre ellas dos el orden puede variar, porque empatan). Quedan afuera Estadística y Programación, con 1 cada una. La condición `carrera_id = 2` va en el `WHERE`, porque no usa una función de agregación.
