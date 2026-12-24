# SQL V: subconsultas y CTE (WITH)

- **Carreras:** Bases de Datos I (UNdeC) y Laboratorio de Datos (LAyGD).
- **Fuente:** elaboración propia para Night; los ejemplos se corrieron en la base de práctica. Base: documentación oficial de PostgreSQL 17, capítulo ["Queries"](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/queries.sgml), secciones "Subqueries" y "WITH Queries" (en inglés; consultado el 2026-12-24). Para practicar en español, [The SQL Booklet](https://thesqlbooklet.com/es/referencia-practica/).
- **Fecha:** 2026-12-24
- **Días del plan:** 30/1; 1 y 5/2

## En palabras simples

Hay preguntas que necesitan **dos pasos**: "¿qué sesiones duraron más que el promedio?". Primero calculás el promedio y después comparás.

Una **subconsulta** es una consulta adentro de otra: hace el primer paso y le pasa el resultado a la de afuera. Una **CTE** (con `WITH`) es lo mismo, pero le ponés un **nombre** al primer paso y lo escribís arriba. Se lee mucho mejor.

## Conceptos clave

### Dónde puede ir una subconsulta

**En el `WHERE`, cuando devuelve un solo valor:**

```sql
SELECT tema, minutos
FROM sesiones
WHERE minutos > (SELECT AVG(minutos) FROM sesiones);
```

**En el `WHERE` con `IN`, cuando devuelve una lista:**

```sql
SELECT nombre
FROM carreras
WHERE id IN (SELECT carrera_id FROM materias WHERE familia = 'Inteligencia artificial');
```

**En el `FROM`, cuando devuelve una tabla.** Necesita un alias:

```sql
SELECT AVG(total) AS promedio_por_dia
FROM (SELECT fecha, SUM(minutos) AS total FROM sesiones GROUP BY fecha) AS por_dia;
```

**Con `EXISTS`, cuando solo importa si hay algo o no:**

```sql
SELECT nombre
FROM carreras c
WHERE NOT EXISTS (SELECT 1 FROM materias m WHERE m.carrera_id = c.id AND m.familia = 'Inglés');
```

Esta última es **correlacionada**: la de adentro usa un dato de la de afuera (`c.id`), así que se evalúa para cada carrera.

### La trampa de NOT IN

Si la lista tiene un `NULL`, `NOT IN` devuelve **cero filas**. NULL es "no sé": la base no puede asegurar que un valor *no* esté en una lista con un "no sé". `NOT EXISTS` no tiene ese problema.

## CTE: ponerle nombre a un paso

```sql
WITH por_area AS (
  SELECT area, SUM(minutos) AS total
  FROM sesiones
  GROUP BY area
)
SELECT area, total
FROM por_area
WHERE total > (SELECT AVG(total) FROM por_area);
```

Se lee en orden: "sea `por_area` el total de cada área; mostrame las que superan el promedio". Fijate que `por_area` se usa **dos veces** sin escribirla dos veces.

Podés encadenar varias, separadas por comas: `WITH a AS (…), b AS (SELECT … FROM a)`.

## Un ejemplo

**¿Qué sesiones duraron más que el promedio?**

1. Corro sola la de adentro: `SELECT AVG(minutos) FROM sesiones;` → **35,77** (son 465 minutos en 13 sesiones).
2. Corro la completa. Salen **6**: Proposiciones (45), Tablas de verdad (60), Repaso Feynman (40), Fórmulas y referencias (50), Ordenar y filtrar (45) y Gráficos simples (40).

**¿Por qué no `WHERE minutos > AVG(minutos)`?** Porque el `WHERE` se evalúa fila por fila, antes de que exista ningún promedio. La subconsulta lo calcula antes, aparte.

## Para qué te sirve

- Es el paso de "sé SQL básico" a "contesto preguntas de verdad".
- Las consultas largas de trabajo casi siempre son una cadena de CTE: cada paso con nombre se puede revisar por separado.

## Preguntas de práctica

1. Mostrá la sesión más larga usando una subconsulta con `MAX`.
2. ¿Qué carreras tienen al menos una materia de la familia Bases de datos? Usá `IN`.
3. ¿Cuántos minutos por día se estudiaron en promedio, contando solo los días con sesiones?
4. Reescribí la pregunta 3 con `WITH`.
5. Explicá con tus palabras cuándo preferís una CTE a una subconsulta.

---

## Respuestas

1. `SELECT tema, minutos FROM sesiones WHERE minutos = (SELECT MAX(minutos) FROM sesiones);` → Tablas de verdad, 60.
2. `SELECT sigla FROM carreras WHERE id IN (SELECT carrera_id FROM materias WHERE familia = 'Bases de datos');` → las tres.
3. Es la consulta del `FROM` de más arriba: **66,43** minutos (465 en 7 días).
4. `WITH por_dia AS (SELECT fecha, SUM(minutos) AS total FROM sesiones GROUP BY fecha) SELECT AVG(total) FROM por_dia;`
5. Cuando hay más de un paso, cuando uso el mismo paso dos veces o cuando otra persona lo va a leer. Si es un solo valor cortito, la subconsulta alcanza.
