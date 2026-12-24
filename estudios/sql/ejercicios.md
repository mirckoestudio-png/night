# Ejercicios de SQL con tus carreras

- **Carreras:** las tres. SQL está en Laboratorio de Datos (LAyGD) y en Bases de Datos I de las dos tecnicaturas.
- **Fuente:** los datos están en [`datos.sql`](datos.sql). Las carreras y las materias son reales, de los planes de estudio. Las sesiones de estudio son **inventadas** para practicar.
- **Fecha:** 2026-12-11
- **Días del plan:** niveles 1 y 2, del 11 al 14/1; nivel 3, del 15 al 18/1; niveles 4 y 5, el 19 y 20/1. Lo que ya hiciste se marca en Night → Temas.

## Cómo practicar

1. En Night → Estudiar → SQL los hacés en el celular y se corrigen solos. O pedile a Claude: "/sql" o "quiero practicar SQL". Claude corre tus consultas en una base de verdad y te muestra el resultado.
2. Si querés probar solo, desde la raíz del repositorio:

   ```bash
   python3 .claude/skills/sql/consultar.py "SELECT * FROM carreras;"
   ```

   Para ver qué tablas y columnas hay: `python3 .claude/skills/sql/consultar.py --tablas`
3. Cada vez la base arranca de cero, así que podés probar sin miedo a romper nada.
4. Primero intentá solo. Si te trabás, mirá la **pista**. La **solución** está al final, y conviene mirarla solo después de intentar.

## Las tablas

| Tabla | Qué tiene | Columnas |
|---|---|---|
| `carreras` | Tus 3 carreras | id, sigla, nombre, universidad, modalidad, cuatrimestres, materias |
| `materias` | 46 materias: las 16 de cada tecnicatura y las 14 de 1.º y 2.º año de la LAyGD | id, carrera_id, nombre, anio, cuatrimestre, familia |
| `sesiones` | 13 sesiones de estudio inventadas | id, fecha, area, tema, minutos, comprension |

`materias.carrera_id` apunta a `carreras.id`: así se sabe de qué carrera es cada materia. Esa columna es una **clave foránea**.

## Nivel 1: mirar una tabla (SELECT y FROM)

1. Mostrá todas las columnas de la tabla `carreras`.
2. Mostrá solo el nombre y la universidad de cada carrera.
3. Mostrá el nombre de todas las materias, en orden alfabético. Mirá bien dónde quedan "Álgebra" y "Ética".

## Nivel 2: filtrar y ordenar (WHERE, AND, OR, NOT, ORDER BY, LIMIT, LIKE)

4. Mostrá las materias de 1.er año de la LAyGD (su `id` en `carreras` es 1).
5. Mostrá el nombre de las materias de la familia "Bases de datos", con la carrera de cada una (por ahora alcanza con `carrera_id`).
6. Mostrá las materias de 2.º año que sean de Estadística o de Matemática. Tienen que salir 5.
7. ¿Cuántas materias **no** son del primer cuatrimestre? Por ahora, mostralas y contalas a ojo.
8. Mostrá las 2 sesiones de estudio más largas.
9. Mostrá las materias que tienen la palabra "Datos" en el nombre.

## Nivel 3: contar y agrupar (COUNT, SUM, AVG, GROUP BY, HAVING)

10. ¿Cuántas materias hay en la tabla?
11. ¿Cuántos minutos se estudiaron en total? ¿Y cuántos por sesión, en promedio?
12. ¿Cuántos minutos se estudiaron de cada área? Ordenalo de mayor a menor.
13. ¿Qué familias tienen más de 6 materias?
14. ¿Qué días se estudió más de una hora en total?
15. ¿Qué nombres de materia se repiten en más de una carrera?

## Nivel 4: unir tablas (JOIN)

16. Mostrá cada materia con la **sigla** de su carrera (LAyGD, TCD o TDW), en vez del número.
17. ¿Cuántas materias de la familia "Bases de datos" tiene cada carrera? Mostrá la sigla.

## Nivel 5: los valores vacíos (NULL)

18. ¿En cuántas sesiones se anotó la comprensión? Compará con el total de sesiones.
19. Mostrá las sesiones que **no** tienen la comprensión anotada. Probá primero con `WHERE comprension = NULL` y fijate qué pasa.
20. ¿Cuál es el promedio de comprensión? ¿Las sesiones sin dato cuentan como 0?

---

## Pistas

1. El asterisco `*` quiere decir "todas las columnas".
2. Después de `SELECT` van los nombres de las columnas, separados por coma.
3. Ordenar es `ORDER BY` con la columna. Para lo de las tildes, mirá en qué lugar quedan y pensá cómo guarda la computadora cada letra.
4. Son dos condiciones que se tienen que cumplir **las dos**: ¿Y u O?
5. Un texto va entre comillas simples: `'Bases de datos'`. Tiene que estar escrito igual que en la tabla, con la mayúscula.
6. Probá primero sin paréntesis y contá cuántas filas salen. Acordate de la lógica proposicional: en `p Y q O r`, ¿qué se resuelve primero?
7. "Distinto de" se escribe `<>`. También podés usar `NOT`.
8. Ordená de mayor a menor (`DESC`) y quedate con las primeras con `LIMIT`.
9. `LIKE` busca un pedazo de texto. El `%` quiere decir "cualquier cosa, o nada".
10. `COUNT(*)` cuenta filas.
11. `SUM` suma y `AVG` promedia. `ROUND(número, 1)` deja un decimal.
12. `GROUP BY area` arma un grupo por área, y `SUM(minutos)` suma dentro de cada grupo.
13. Para filtrar **grupos** no sirve `WHERE`: se usa `HAVING`, que va después de `GROUP BY`.
14. Agrupá por fecha y filtrá con `HAVING`. Una hora son 60 minutos.
15. Agrupá por nombre y quedate con los grupos que tienen más de una fila.
16. `JOIN carreras ON carreras.id = materias.carrera_id`. Cuando dos tablas tienen una columna con el mismo nombre (las dos tienen `id`), poné la tabla adelante: `materias.nombre`.
17. Juntá el ejercicio 16 con el 12: primero unís, después filtrás con `WHERE` y al final agrupás.
18. `COUNT(*)` cuenta filas; `COUNT(columna)` cuenta solo las que tienen dato.
19. NULL quiere decir "no sé". ¿"No sé" es igual a "no sé"? Para preguntar si algo está vacío se usa `IS NULL`.
20. Calculá el promedio con `AVG` y después a mano, de las dos maneras: dividiendo por 11 y por 13.

---

## Soluciones

Mirálas después de intentar. Hay más de una forma correcta: si la tuya da lo mismo, está bien.

1. `SELECT * FROM carreras;` (3 filas)
2. `SELECT nombre, universidad FROM carreras;`
3. `SELECT nombre FROM materias ORDER BY nombre;` "Álgebra", "Álgebra Matricial" y "Ética y Legislación" quedan **al final**, después de la Z. SQLite ordena por el código de cada letra, y la Á y la É tienen un código más alto que todas las letras sin tilde. Esto se llama **intercalación** (en inglés, *collation*), y cada base de datos la maneja distinto. Está explicado en el [diario de la semana 1](../../docs/diario/semana-01.md).
4. `SELECT nombre FROM materias WHERE carrera_id = 1 AND anio = 1;` (6 materias)
5. `SELECT nombre, carrera_id FROM materias WHERE familia = 'Bases de datos';` (6 materias)
6. `SELECT nombre, familia FROM materias WHERE anio = 2 AND (familia = 'Estadística' OR familia = 'Matemática');` (5 filas). **Sin paréntesis salen 11**, porque el Y se resuelve antes que el O. Entonces SQL entiende "(2.º año Y Estadística) O Matemática" y te trae todas las de Matemática, de cualquier año. Es la misma regla que en lógica.
7. `SELECT nombre, cuatrimestre FROM materias WHERE cuatrimestre <> 'primero';` (26 filas: las del segundo y las anuales). Con lo del nivel 3: `SELECT COUNT(*) FROM materias WHERE cuatrimestre <> 'primero';`
8. `SELECT tema, minutos FROM sesiones ORDER BY minutos DESC LIMIT 2;` (Tablas de verdad, 60, y Fórmulas y referencias, 50)
9. `SELECT nombre FROM materias WHERE nombre LIKE '%Datos%';` (11 materias). En SQLite, `LIKE` no distingue mayúsculas de minúsculas, así que `'%datos%'` da lo mismo. En otras bases sí las distingue.
10. `SELECT COUNT(*) FROM materias;` (46)
11. `SELECT SUM(minutos), ROUND(AVG(minutos), 1) FROM sesiones;` (465 minutos en total, 35,8 por sesión)
12. `SELECT area, SUM(minutos) AS total FROM sesiones GROUP BY area ORDER BY total DESC;` (Lógica 215, Excel 155, Conjuntos 95). `AS total` le pone nombre a la columna.
13. `SELECT familia, COUNT(*) AS n FROM materias GROUP BY familia HAVING COUNT(*) > 6;` (4 familias con 7: Inteligencia artificial, Matemática, Programación y Ética y proyecto)
14. `SELECT fecha, SUM(minutos) FROM sesiones GROUP BY fecha HAVING SUM(minutos) > 60;` (5 días). El 16/12 suma exactamente 60 y no sale, porque "más de 60" no incluye el 60. Para incluirlo: `>= 60`.
15. `SELECT nombre, COUNT(*) FROM materias GROUP BY nombre HAVING COUNT(*) > 1;` (Inglés, Taller Integrador y Ética y Legislación). "Algoritmos y Estructura de Datos" y "Algoritmos y Estructuras de Datos" **no** salen, porque una tiene una "s" de más: para SQL son textos distintos.
16. `SELECT materias.nombre, carreras.sigla FROM materias JOIN carreras ON carreras.id = materias.carrera_id;` (46 filas)
17. `SELECT carreras.sigla, COUNT(*) AS n FROM materias JOIN carreras ON carreras.id = materias.carrera_id WHERE materias.familia = 'Bases de datos' GROUP BY carreras.sigla ORDER BY n DESC;` (TCD 3, TDW 2 y LAyGD 1. Ojo: de la LAyGD solo cargamos 1.º y 2.º año)
18. `SELECT COUNT(*), COUNT(comprension) FROM sesiones;` (13 sesiones, 11 con la comprensión anotada)
19. `SELECT fecha, tema FROM sesiones WHERE comprension IS NULL;` (2 sesiones). Con `= NULL` sale **0**: comparar algo con "no sé" da "no sé", que no es verdadero, y el `WHERE` solo deja pasar lo verdadero. Por eso la lógica de SQL tiene tres valores: verdadero, falso y desconocido.
20. `SELECT ROUND(AVG(comprension), 2) FROM sesiones;` (3,45). `AVG` **ignora** los NULL: suma 38 y divide por 11, no por 13. Si contaran como 0, daría 38 / 13 = 2,92. Por eso, antes de sacar un promedio, hay que fijarse cuántos datos faltan. Esto es estadística y vas a usarlo todo el tiempo.
