# SQL IV: crear tablas y modificar datos

- **Carreras:** Bases de Datos I (Ciencia de Datos y Desarrollo Web, UNdeC) y Laboratorio de Datos (LAyGD, 2.º año).
- **Fuente:** elaboración propia para Night; los ejemplos se corrieron en la base de práctica (SQLite). Base: documentación oficial de PostgreSQL 17, capítulos ["Data Definition"](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/ddl.sgml) y ["Data Manipulation"](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/dml.sgml) (en inglés; consultados el 2026-12-24). Para practicar en español, [The SQL Booklet](https://thesqlbooklet.com/es/referencia-practica/).
- **Fecha:** 2026-12-24
- **Días del plan:** 28 y 29/1

## En palabras simples

Hasta ahora **leías** tablas. Ahora las **creás** y las **cambiás**.

`CREATE TABLE` es diseñar un formulario en blanco: decís qué casilleros tiene, qué se puede escribir en cada uno y cuáles son obligatorios. `INSERT` lo llena, `UPDATE` corrige y `DELETE` borra.

Lo mejor de una base de datos es que **las reglas las cuida ella**: si alguien quiere cargar un dato mal, lo rechaza.

## Conceptos clave

### Crear: columnas, tipos y reglas

```sql
CREATE TABLE tramites (
  id         INTEGER PRIMARY KEY,
  carrera_id INTEGER NOT NULL REFERENCES carreras(id),
  nombre     TEXT NOT NULL UNIQUE,
  dias       INTEGER CHECK (dias > 0),
  estado     TEXT NOT NULL DEFAULT 'pendiente'
);
```

| Regla | Qué cuida |
|---|---|
| `PRIMARY KEY` | Identifica cada fila: no se repite ni queda vacía |
| `NOT NULL` | El dato es obligatorio |
| `UNIQUE` | No puede haber dos iguales |
| `CHECK (…)` | Tiene que cumplir una condición |
| `REFERENCES tabla(id)` (clave foránea) | Tiene que existir en la otra tabla |
| `DEFAULT valor` | Lo que se guarda si no decís nada |

**Detalle de SQLite:** las claves foráneas vienen **apagadas**. Se encienden con `PRAGMA foreign_keys = ON;`. En PostgreSQL y otros motores andan siempre.

## Cargar y cambiar datos

```sql
INSERT INTO tramites (carrera_id, nombre, dias) VALUES
  (1, 'Legalizar el analítico', 10),
  (1, 'Mandar la documentación', 25);

UPDATE tramites SET estado = 'hecho' WHERE id = 1;

DELETE FROM tramites WHERE id = 2;
```

- **En el `INSERT`, nombrá las columnas.** Si un día la tabla cambia, tu consulta sigue andando.
- **`UPDATE` y `DELETE` sin `WHERE` afectan TODAS las filas.** No preguntan.
- **El hábito que te salva:** primero corré un `SELECT` con el mismo `WHERE`. Si muestra lo que esperabas, recién ahí cambiás `SELECT *` por `DELETE`.
- **`DELETE` no es `DROP`:** `DELETE FROM tramites` vacía la tabla, pero la tabla sigue. `DROP TABLE tramites` la hace desaparecer.
- **Transacción:** entre `BEGIN;` y `COMMIT;` los cambios van juntos. Si algo sale mal, `ROLLBACK;` vuelve todo atrás.

## Un ejemplo

Con la tabla recién creada y los dos trámites cargados:

1. `SELECT id, nombre, estado FROM tramites;` muestra los dos, con estado **pendiente**: lo puso el `DEFAULT`.
2. `INSERT INTO tramites (carrera_id, nombre) VALUES (1, 'Legalizar el analítico');` → **error**: `UNIQUE`, ese nombre ya está.
3. `INSERT INTO tramites (carrera_id, nombre, dias) VALUES (1, 'Foto', 0);` → **error**: `CHECK`, 0 no es mayor que 0.
4. `INSERT INTO tramites (nombre) VALUES ('Foto');` → **error**: `NOT NULL`, falta la carrera.
5. `INSERT INTO tramites (carrera_id, nombre) VALUES (99, 'Foto');` → **error** de clave foránea (si está encendida): la carrera 99 no existe.

Los cuatro errores son buenas noticias: la base te defendió.

## Para qué te sirve

- Es **llevar tu diseño** (entidades, claves y relaciones) a una base real.
- Cada regla que ponés hoy es un dato sucio menos que limpiar después.

## Preguntas de práctica

1. ¿Qué diferencia hay entre `PRIMARY KEY` y `UNIQUE`?
2. Escribí el `CREATE TABLE` de `libros`: título obligatorio, año mayor que 1400 y código que identifica cada libro.
3. ¿Qué hace `UPDATE sesiones SET minutos = 60;`?
4. ¿Cómo harías para borrar solo las sesiones de Excel de menos de 30 minutos, con cuidado?
5. Explicá con tus palabras por qué conviene que la regla esté en la base y no solo en la app.

---

## Respuestas

1. Las dos prohíben repetidos. La clave primaria, además, no puede estar vacía y hay **una sola** por tabla: es *la* identidad de la fila. `UNIQUE` puede haber en varias columnas.
2. `CREATE TABLE libros (codigo INTEGER PRIMARY KEY, titulo TEXT NOT NULL, anio INTEGER CHECK (anio > 1400));`
3. Pone 60 minutos en **todas** las sesiones, porque no tiene `WHERE`.
4. Primero `SELECT * FROM sesiones WHERE area = 'Excel' AND minutos < 30;`. En la base de práctica sale una sola, la de 20 minutos. Después, `DELETE FROM sesiones WHERE area = 'Excel' AND minutos < 30;`.
5. Porque a la base se le pueden cargar datos desde muchos lados: otra app, una planilla, una consulta a mano. Si la regla está en la base, vale para todos.
