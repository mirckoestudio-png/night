# Normalización: que cada dato se guarde una sola vez

- **Carreras:** las tres. Bases de Datos I (las dos tecnicaturas de la UNdeC) y Laboratorio de Datos (LAyGD).
- **Fuente:** elaboración propia para Night. El ejemplo es inventado, y la consulta final se comprobó con SQLite el 2026-12-24. Para leer más: los módulos de Bases de Datos de la [UOC, de acceso abierto](https://openaccess.uoc.edu/handle/10609/200) (no se volvieron a consultar para este apunte).
- **Fecha:** 2026-12-24
- **Días del plan:** semana 6 (16 y 19 de enero de 2027). Antes: [modelado de datos](2026-12-18_modelado-de-datos.md) y [SQL III: JOIN](2027-01-10_sql-join-y-null.md).

## En palabras simples

Imaginá que anotás la dirección de una amistad en diez papelitos. Si se muda, tenés que corregir los diez. Si te olvidás uno, ya no sabés cuál es la verdadera.

**Normalizar** es ordenar las tablas para que cada dato esté escrito **en un solo lugar**. Si cambia, lo cambiás una vez.

Se hace por pasos, que se llaman **formas normales**. Cada una arregla un problema distinto, y para estar en una hay que cumplir también las anteriores. Con las tres primeras alcanza para casi todos los diseños.

## Conceptos clave

- **Redundancia:** el mismo dato guardado varias veces.
- **Anomalías:** los problemas que trae la redundancia.
  - **Al modificar:** hay que cambiar muchas filas y, si falta una, los datos se contradicen.
  - **Al borrar:** borrás una cosa y perdés otra sin querer.
  - **Al agregar:** no podés guardar algo porque todavía te falta otro dato.
- **Dependencia funcional:** *A decide B* (se escribe **A → B**) si para cada valor de A hay **un solo** valor de B. El número de estudiante decide el nombre. Es la misma idea que una [función](../../LAyGD/ingreso/apuntes/2027-01-08_funciones-y-modelos.md): a cada entrada, una sola salida.
- **Clave compuesta:** una clave primaria formada por dos o más columnas juntas.
- **1.ª forma normal (1FN):** en cada celda va **un solo valor**. Nada de listas ("SQL, Excel") ni de columnas repetidas (`materia1`, `materia2`, `materia3`).
- **2.ª forma normal (2FN):** cada columna que no es clave depende de la clave **entera**, no de una parte. Solo puede fallar cuando la clave es compuesta.
- **3.ª forma normal (3FN):** cada columna que no es clave depende **solo de la clave**, y no de otra columna que tampoco es clave.

Para acordarte: cada dato depende **de la clave** (1FN), **de toda la clave** (2FN) y **de nada más que la clave** (3FN).

## Un ejemplo

### El punto de partida

Una planilla de cursos. En cada aula se dictan varias materias y cada materia usa siempre la misma aula.

| est_id | estudiante | materias y notas |
|---|---|---|
| 1 | Ana | SQL: 9, Excel: 7 |
| 2 | Beto | SQL: 6 |
| 3 | Caro | Excel: 8, Lógica: 10 |

¿Cuál es el promedio de SQL? No se puede calcular sin cortar textos.

### Paso 1: 1FN, un valor por celda

Una fila por cada estudiante **en cada materia**:

| est_id | estudiante | mat_id | materia | aula | piso | nota |
|---|---|---|---|---|---|---|
| 1 | Ana | 10 | SQL | A1 | 1 | 9 |
| 1 | Ana | 20 | Excel | B2 | 2 | 7 |
| 2 | Beto | 10 | SQL | A1 | 1 | 6 |
| 3 | Caro | 20 | Excel | B2 | 2 | 8 |
| 3 | Caro | 30 | Lógica | A1 | 1 | 10 |

La clave es la pareja (`est_id`, `mat_id`). Ya se puede consultar, pero están las tres anomalías:

- si SQL se muda de aula, hay que cambiar 2 filas;
- si Caro deja Lógica y borro su fila, desaparece la materia entera;
- no puedo cargar una materia nueva hasta que alguien se anote.

### Paso 2: 2FN, que dependa de toda la clave

Pregunto de qué depende cada columna:

- `estudiante` depende solo de `est_id`. Sale a su tabla.
- `materia`, `aula` y `piso` dependen solo de `mat_id`. Salen a la suya.
- `nota` necesita **las dos**: Ana tiene dos notas y SQL también. Se queda.

Quedan tres tablas: `estudiantes` (id, nombre), `materias` (id, nombre, aula, piso) y `notas` (est_id, mat_id, nota).

### Paso 3: 3FN, y de nada más

En `materias`, el `piso` no depende de la materia: depende del **aula**. SQL y Lógica repiten que A1 está en el piso 1. El camino es `id → aula → piso`: una dependencia que pasa por el medio (se llama **transitiva**). El piso se va a una tabla `aulas`.

**Resultado:**

| Tabla | Columnas | Filas |
|---|---|---|
| `estudiantes` | **id**, nombre | 3 |
| `aulas` | **aula**, piso | 2 |
| `materias` | **id**, nombre, aula (clave foránea) | 3 |
| `notas` | **est_id**, **mat_id**, nota | 5 |

En negrita, la clave primaria. En `notas`, cada parte de la clave es además una clave foránea: es la tabla intermedia de la relación muchos a muchos.

### ¿Se perdió algo?

No. Con JOIN vuelve a salir la tabla de 5 filas del paso 1:

```sql
SELECT e.id, e.nombre, m.id, m.nombre, a.aula, a.piso, n.nota
FROM notas AS n
JOIN estudiantes AS e ON n.est_id = e.id
JOIN materias AS m ON n.mat_id = m.id
JOIN aulas AS a ON m.aula = a.aula
ORDER BY e.id, m.id;
```

Estas tablas no están en la base de práctica: es para leerla. Ahora la dirección es clara: **se guarda separado y se une al consultar**.

## Dos trampas

- **Agregar un `id` no normaliza.** Si a la tabla del paso 1 le ponés una columna `id`, la clave deja de ser compuesta, pero el nombre del aula se sigue repitiendo. Preguntate siempre qué identifica **de verdad** a la fila.
- **Las dependencias salen de las reglas, no de los datos.** Que hoy cada materia tenga una sola aula no prueba que siempre sea así. Hay que preguntarlo.

A veces, en las tablas para informes, se repiten datos **a propósito** para consultar más rápido. Se llama desnormalizar, y lo vas a ver más adelante con el modelo estrella. Primero se aprende a normalizar.

## Para qué te sirve

- **Para diseñar:** es la prueba de calidad de cualquier diagrama entidad-relación.
- **Para limpiar datos:** muchas planillas reales son como la del principio. El primer trabajo es llevarlas a 1FN.
- **En Excel:** una tabla dinámica necesita justo eso, un valor por celda y una fila por caso.

## Preguntas de práctica

1. ¿Qué forma normal rompe cada caso? a) una columna `telefonos` con "111, 222"; b) una tabla `pedidos` con `cliente_id` y `ciudad_del_cliente`, y clave `id`; c) una tabla con clave (`pedido_id`, `producto_id`) y una columna `nombre_del_producto`.
2. Explicalo con tus palabras: ¿por qué una tabla en 1FN con una clave de **una sola** columna ya está en 2FN?
3. En la tabla del paso 1, inventá un ejemplo de cada anomalía (modificar, borrar y agregar) distinto de los del apunte.
4. Una biblioteca guarda préstamos así: `prestamos(socio_id, libro_id, fecha, nombre_socio, titulo, editorial, pais_editorial)`, con clave (`socio_id`, `libro_id`, `fecha`). Cada libro tiene una sola editorial y cada editorial, un solo país. Llevala a 3FN.
5. La tabla `sesiones` de tu base de práctica tiene `id`, `fecha`, `area`, `tema`, `minutos` y `comprension`. Suponé que cada tema pertenece a una sola área. ¿Está en 3FN? ¿Cómo la arreglarías?

---

## Respuestas

1. a) **1FN**: hay dos valores en una celda. b) **3FN**: la ciudad depende del cliente, que no es la clave de `pedidos`. c) **2FN**: el nombre depende solo de `producto_id`, una parte de la clave.
2. Porque la 2FN pide que nada dependa de **una parte** de la clave, y una sola columna no tiene partes. (Si la clave es un `id` agregado, igual mirá la primera trampa.)
3. Por ejemplo: a) si se corrige "Ana" por "Anahí", hay que cambiar 2 filas; b) si Beto deja SQL y borro su única fila, pierdo que Beto existe; c) no puedo cargar a alguien que se inscribió en la institución pero todavía no eligió materias.
4. Cuatro tablas:
   - `socios` (**id**, nombre);
   - `editoriales` (**id**, nombre, pais);
   - `libros` (**id**, titulo, editorial_id);
   - `prestamos` (**socio_id**, **libro_id**, **fecha**).

   El nombre y el título salen por 2FN (dependen de una parte de la clave). El país sale por 3FN (depende de la editorial).
5. **No.** El camino es `id → tema → area`: el área depende del tema, que no es clave. Se arregla con una tabla `temas` (**id**, nombre, area), y en `sesiones` queda `tema_id` en lugar de `tema` y `area`. Si querés evitar que un área se escriba de dos maneras, también puede tener su propia tabla.
