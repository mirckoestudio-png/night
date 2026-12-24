# SQL III: unir tablas con JOIN y entender NULL

- **Carreras:** las tres. LAyGD: Laboratorio de Datos (2.º año). UNdeC: Bases de Datos I (1.er año de las dos tecnicaturas).
- **Fuente:** elaboración propia para Night. Todas las consultas se probaron en la base de práctica de `estudios/sql/` el 2026-12-24. Para leer más, en español: [The SQL Booklet, referencia práctica](https://thesqlbooklet.com/es/referencia-practica/) (la pasó la persona el 2026-12-12; usa SQL Server y no se volvió a consultar para este apunte).
- **Fecha:** 2026-12-24
- **Días del plan:** semana 5 (10 y 12 de enero de 2027). Ejercicios: niveles 4 y 5 de [`ejercicios.md`](../../sql/ejercicios.md) (del 16 al 20). Antes: [modelado de datos](2026-12-18_modelado-de-datos.md) y [SQL II](2027-01-01_sql-group-by-having.md).

## En palabras simples

En una base bien armada, cada cosa está en su tabla: las carreras en una y las materias en otra. La tabla `materias` no dice "LAyGD": dice `carrera_id = 1`, y ese 1 es el `id` de la LAyGD en la tabla `carreras`.

**JOIN** vuelve a juntar esas dos tablas. Es como tener una lista de alumnos con el número de curso y, al lado, la lista de cursos: buscás el número en la segunda y completás el nombre.

El `JOIN` común muestra solo lo que tiene pareja en las dos tablas. El **LEFT JOIN** muestra todo lo de la primera tabla, aunque no tenga pareja, y rellena lo que falta con **NULL**.

**NULL** quiere decir "no hay dato". No es cero ni un texto vacío, y por eso se pregunta de otra forma.

## Conceptos clave

- **Clave primaria y clave foránea:** `carreras.id` identifica a cada carrera (primaria). `materias.carrera_id` apunta a ella (foránea). El JOIN casi siempre une esas dos.
- **JOIN … ON …:** `ON` dice cómo se emparejan las filas: `ON c.id = m.carrera_id`. `JOIN` e `INNER JOIN` son lo mismo.
- **Alias de tabla:** `materias AS m` te deja escribir `m.nombre` en vez de `materias.nombre`.
- **Columna ambigua:** las dos tablas tienen `id` y `nombre`. Si escribís `id` solo, SQLite responde `ambiguous column name: id`. Poné siempre la tabla adelante.
- **LEFT JOIN:** conserva **todas** las filas de la tabla de la izquierda, la que va después del `FROM`. Si una no tiene pareja, las columnas de la otra tabla salen en NULL.
- **El JOIN repite filas:** la LAyGD tiene 14 materias cargadas, así que después del JOIN aparece 14 veces. No es un error, pero si sumás una columna de `carreras`, la sumás 14 veces.
- **IS NULL e IS NOT NULL:** la forma de preguntar si falta un dato. `= NULL` nunca encuentra nada.
- **Lógica de tres valores:** comparar algo con NULL no da verdadero ni falso: da **desconocido**. El `WHERE` solo deja pasar lo verdadero.

## Un ejemplo

### 1. JOIN: la sigla en vez del número

```sql
SELECT m.nombre, c.sigla
FROM materias AS m
JOIN carreras AS c ON c.id = m.carrera_id
WHERE m.familia = 'Bases de datos'
ORDER BY c.sigla, m.nombre;
```

| nombre | sigla |
|---|---|
| Laboratorio de Datos | LAyGD |
| Base de Datos II | TCD |
| Bases de Datos I | TCD |
| Infraestructura para Ciencia de Datos | TCD |
| Bases de Datos I: Relacional | TDW |
| Bases de Datos II: No Relacional | TDW |

Paso a paso: toma cada materia, busca la carrera que tiene ese `id`, pega las dos filas y recién después filtra por familia.

### 2. LEFT JOIN: que aparezcan también los ceros

"¿Cuántas materias de Computadoras y redes tiene **cada** carrera?"

```sql
SELECT c.sigla, COUNT(m.id) AS materias
FROM carreras AS c
LEFT JOIN materias AS m
  ON m.carrera_id = c.id AND m.familia = 'Computadoras y redes'
GROUP BY c.sigla
ORDER BY materias DESC;
```

| sigla | materias |
|---|---|
| TDW | 4 |
| LAyGD | 0 |
| TCD | 0 |

(De la LAyGD solo están cargados 1.º y 2.º año.) Acá hay dos trampas:

1. **`COUNT(*)` en vez de `COUNT(m.id)`:** la LAyGD y la TCD darían 1, no 0. El LEFT JOIN les deja una fila rellena con NULL, y `COUNT(*)` cuenta filas. `COUNT(m.id)` cuenta solo las que tienen materia.
2. **La familia en el `WHERE` en vez del `ON`:** saldría solo la TDW. En las filas sin pareja, `m.familia` es NULL, y el `WHERE` las borra. Tu LEFT JOIN queda igual que un JOIN común.

### 3. NULL: los datos que desaparecen

En `sesiones` hay 13 filas:

| Condición | Filas |
|---|---|
| `WHERE comprension = 4` | 5 |
| `WHERE comprension <> 4` | 6 |
| `WHERE comprension IS NULL` | 2 |

"Igual a 4" y "distinto de 4" suman 11, no 13. Las 2 sesiones sin nota no entran en ninguna de las dos: de un dato que falta no se puede decir que sea 4 ni que no lo sea.

## Para qué te sirve

- **Es lo que más vas a usar en SQL:** casi ninguna pregunta real se contesta con una sola tabla.
- **Ya lo hiciste en Excel:** `BUSCARX` es primo del LEFT JOIN. Trae el dato de otra tabla con una clave. La diferencia: `BUSCARX` trae una sola coincidencia y el JOIN las trae todas.
- **Conjuntos:** el JOIN se queda con las claves que están en las dos tablas, como una intersección.
- **Estadística:** antes de sacar un promedio hay que saber cuántos datos faltan.

## Preguntas de práctica

1. `materias` tiene 46 filas y `carreras`, 3. ¿Cuántas filas da el JOIN por `carrera_id`? ¿Por qué no da 3 ni 138 (46 × 3)?
2. Explicalo con tus palabras: ¿qué diferencia hay entre `JOIN` y `LEFT JOIN`? Usá el ejemplo de una lista de alumnos y una lista de notas.
3. `SELECT SUM(cuatrimestres) FROM carreras;` da 17. La misma suma, después de unir con `materias`, da 254. ¿Qué pasó?
4. Querés las sesiones donde la comprensión no fue 4, **incluidas** las que no tienen nota. ¿Cómo escribís el `WHERE`? ¿Cuántas salen?
5. Escribí la consulta que muestra qué carreras **no** tienen ninguna materia de la familia Inglés. Pista: LEFT JOIN y después quedate con las que no encontraron pareja. Probala con "/sql": tiene que salir 1.

---

## Respuestas

1. Da **46**. Cada materia tiene una sola carrera, así que encuentra una sola pareja. Daría 138 si te olvidaras del `ON` y se combinara todo con todo (se llama **producto cartesiano**).
2. `JOIN` muestra solo a los alumnos que tienen nota. `LEFT JOIN`, con los alumnos a la izquierda, muestra a todos: quien no tiene nota aparece igual, con NULL.
3. El JOIN repitió cada carrera una vez por materia, y la suma contó sus cuatrimestres todas esas veces: 9 × 14 + 4 × 16 + 4 × 16 = 254. Si vas a sumar una columna de la tabla "uno", sumala antes de unir.
4. `WHERE comprension <> 4 OR comprension IS NULL`. Salen **8**: las 6 con otra nota y las 2 sin nota.
5. Una forma:

   ```sql
   SELECT c.sigla
   FROM carreras AS c
   LEFT JOIN materias AS m
     ON m.carrera_id = c.id AND m.familia = 'Inglés'
   WHERE m.id IS NULL;
   ```

   Sale la **TCD**. Acá el `WHERE` sobre la tabla de la derecha está bien puesto, porque lo que buscás son justamente las filas sin pareja.
