# SQL VI: funciones de ventana

- **Carreras:** Bases de Datos (UNdeC) y Laboratorio de Datos (LAyGD).
- **Fuente:** elaboración propia para Night; los ejemplos se corrieron en la base de práctica. Base: documentación oficial de PostgreSQL 17, tutorial, ["Window Functions"](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/advanced.sgml) (en inglés; consultado el 2026-12-24). Para practicar en español, [The SQL Booklet](https://thesqlbooklet.com/es/referencia-practica/).
- **Fecha:** 2026-12-24
- **Días del plan:** 12/3. Antes: [GROUP BY](2027-01-01_sql-group-by-having.md) y [subconsultas y CTE](2027-01-30_sql-subconsultas-y-cte.md).

## En palabras simples

`GROUP BY` **aplasta** las filas: de 13 sesiones te deja una por área. A veces querés el resumen **sin perder el detalle**: "mostrame cada sesión y, al lado, el total de su área".

Eso hacen las **funciones de ventana**: cada fila mira por una ventana a otras filas relacionadas, calcula algo y **sigue siendo ella misma**.

## Conceptos clave

La señal es la palabra **`OVER`**:

```sql
función() OVER (PARTITION BY … ORDER BY …)
```

- **`PARTITION BY`:** en qué grupos se divide. Como `GROUP BY`, pero sin juntar las filas.
- **`ORDER BY` adentro de `OVER`:** en qué orden mira la ventana. No es el orden en que se muestra el resultado.
- **`OVER ()` vacío:** la ventana es toda la tabla.

| Función | Qué da |
|---|---|
| `ROW_NUMBER()` | número de fila: 1, 2, 3, sin empates |
| `RANK()` | puesto con empates, y saltea: 1, 2, 2, 4 |
| `DENSE_RANK()` | puesto con empates, sin saltear: 1, 2, 2, 3 |
| `LAG(col)` / `LEAD(col)` | el valor de la fila anterior / siguiente |
| `SUM`, `AVG`, `COUNT`… | con `OVER`, el resumen al lado de cada fila |

- **Con `ORDER BY`, `SUM` acumula:** suma desde la primera fila hasta la actual.
- **Se calculan después** de `WHERE`, `GROUP BY` y `HAVING`. Por eso **no se pueden usar en el `WHERE`**: hay que envolver la consulta en una CTE y filtrar afuera.

## Un ejemplo

**1. Cada sesión con el total de su área:**

```sql
SELECT area, tema, minutos,
       SUM(minutos) OVER (PARTITION BY area) AS total_area
FROM sesiones;
```

Salen las **13** filas. Con `GROUP BY area` saldrían solo 3, sin los temas.

**2. Minutos acumulados día por día:**

```sql
SELECT fecha, SUM(minutos) AS del_dia,
       SUM(SUM(minutos)) OVER (ORDER BY fecha) AS acumulado
FROM sesiones
GROUP BY fecha
ORDER BY fecha;
```

La última fila tiene que dar **465**, el total de la tabla. Buena forma de controlar.

**3. La sesión más larga de cada área:**

```sql
WITH puestos AS (
  SELECT area, tema, minutos,
         ROW_NUMBER() OVER (PARTITION BY area ORDER BY minutos DESC, id) AS puesto
  FROM sesiones
)
SELECT area, tema, minutos
FROM puestos
WHERE puesto = 1;
```

Este patrón ("**el mejor de cada grupo**") se usa todo el tiempo.

## Para qué te sirve

- Rankings, acumulados y comparaciones con el mes anterior: tres pedidos clásicos en un trabajo con datos, y también en entrevistas.

## Preguntas de práctica

1. ¿Cuántas filas devuelve una consulta sobre 13 sesiones con `AVG(minutos) OVER ()`?
2. Los minutos son 60, 50, 50 y 40. ¿Qué dan `ROW_NUMBER`, `RANK` y `DENSE_RANK`, de mayor a menor?
3. ¿Por qué falla `SELECT … FROM sesiones WHERE ROW_NUMBER() OVER (ORDER BY minutos) = 1`?
4. Escribí una consulta que muestre cada sesión y cuánto se aparta del promedio de su área.
5. Explicá con tus palabras la diferencia entre `GROUP BY` y `PARTITION BY`.

---

## Respuestas

1. Las **13**, todas con el mismo promedio al lado.
2. 1, 2, 3, 4. / 1, 2, 2, 4. / 1, 2, 2, 3.
3. Porque el `WHERE` se evalúa antes que la ventana: el número de fila todavía no existe. Va en una CTE y se filtra afuera.
4. `SELECT tema, area, minutos, minutos - AVG(minutos) OVER (PARTITION BY area) AS diferencia FROM sesiones;`
5. `GROUP BY` junta las filas de cada grupo en una sola. `PARTITION BY` marca los grupos para hacer la cuenta, pero deja todas las filas.
