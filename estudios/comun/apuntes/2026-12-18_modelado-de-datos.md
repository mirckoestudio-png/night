# Modelado de datos: entidades, claves y relaciones

- **Carreras:** las tres. Es la base de Bases de Datos I (las dos tecnicaturas de la UNdeC) y de Laboratorio de Datos (LAyGD).
- **Fuente:** elaboración propia para Night, a partir del plan (semana 2) y de `docs/plan-2027.md`. Para leer más, material público de universidades (consultado el 2026-12-12): [Teórico de Entidad-Relación, Universidad Nacional de Río Cuarto](https://www.evelia.unrc.edu.ar/evelia/archivos/idAula5086375488/materiales/teoricos/Teorico_2_Entidad-Relacion_.pdf) y [Introducción al diseño de bases de datos, UOC (acceso abierto)](https://openaccess.uoc.edu/bitstream/10609/200/6/Bases%20de%20datos_M%c3%b3dulo4_Introducci%c3%b3n%20al%20dise%c3%b1o%20de%20bases%20de%20datos.pdf).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** 18 (Modelado I), 19 (Modelado II), 20 (repaso), 22 (Modelado III) y 24 de diciembre (tu primer diseño)

## En palabras simples

**Modelar** es decidir, antes de guardar nada, qué cosas vas a guardar y cómo se conectan. Cada "cosa" (una carrera, una materia, una sesión de estudio) es una **entidad**, y se convierte en una tabla. Los datos de cada entidad son sus **atributos**, y se convierten en columnas.

Cada fila necesita algo que la identifique sin confusión: su **clave primaria**. Y cuando una tabla necesita decir "esto pertenece a aquello", guarda la clave del otro: una **clave foránea**.

La pregunta más importante de todo el tema: **¿qué representa una fila de esta tabla?** Si no lo podés decir en una frase, el diseño todavía no está claro.

## Conceptos clave

- **Entidad:** algo sobre lo que querés guardar datos. Se vuelve una tabla.
- **Atributo:** un dato de la entidad. Se vuelve una columna.
- **Registro (fila):** un caso concreto: una materia en particular.
- **Granularidad:** qué representa una fila. "Cada fila es una sesión de estudio" no es lo mismo que "cada fila es un día de estudio".
- **Clave primaria (PK, de *primary key* en inglés):** la columna (o el grupo de columnas) que identifica cada fila. Nunca se repite, nunca está vacía y no debería cambiar. Muchas veces es un número inventado (`id`).
- **Clave foránea (FK, de *foreign key*):** una columna que guarda la clave primaria de otra tabla. Así se conectan las tablas.
- **Integridad referencial:** una clave foránea no puede apuntar a algo que no existe.
- **Relación 1 a 1:** a cada uno le corresponde uno solo. Persona y pasaporte vigente.
- **Relación 1 a muchos (1 a N):** uno del lado "1" tiene muchos del otro lado, y cada uno de esos tiene uno solo. Cliente y pedidos. **La clave foránea va del lado "muchos".**
- **Relación muchos a muchos (N a M):** autores y libros: un libro puede tener varios autores **y** un autor puede escribir varios libros. Tiene que pasar en los dos sentidos; si pasa en uno solo, es 1 a N. Se resuelve con una **tabla intermedia** que tiene las dos claves foráneas.
- **Diagrama entidad-relación (DER):** el dibujo del diseño: cajas para las entidades y líneas para las relaciones. En la notación "pata de gallo", el lado "muchos" termina en tres rayitas. En muchos cursos se usa la notación de Chen, con rombos para las relaciones.

## Un ejemplo

Una app de música guarda artistas, canciones y listas de reproducción.

1. **Entidades:** artistas, canciones y listas. Cada fila de `canciones` es **una canción**.
2. **Claves primarias:** cada tabla tiene su `id`. El nombre no sirve: hay canciones distintas con el mismo nombre.
3. **Artistas y canciones es 1 a N** (en este ejemplo, cada canción tiene un artista). La clave foránea va en `canciones`:

| canciones.id | titulo | duracion_seg | artista_id |
|---|---|---|---|
| 1 | Canción A | 210 | 7 |
| 2 | Canción B | 185 | 7 |
| 3 | Canción C | 240 | 9 |

4. **Listas y canciones es N a M:** una lista tiene muchas canciones y una canción está en muchas listas. Se agrega la tabla intermedia `lista_canciones` con `lista_id`, `cancion_id` y `posicion`. Cada fila de esa tabla es **"tal canción está en tal lista, en tal lugar"**.

## Para qué te sirve

- La base de práctica de SQL que usás en la semana 3 está hecha así: `materias.carrera_id` es una clave foránea que apunta a `carreras.id`.
- En Excel, `BUSCARX` (semana 2) usa la clave foránea a mano: toma el código guardado en una tabla y trae el dato de la otra. En SQL, eso lo hace el `JOIN`.
- En SQL, el `JOIN` (semana 5) une tablas siguiendo las claves foráneas. Si el diseño está mal, el `JOIN` duplica filas e infla los totales.
- Saber decir qué representa una fila es lo que más se usa en cualquier análisis, en las tres carreras.

## Preguntas de práctica

1. ¿Por qué el nombre de una persona es una mala clave primaria? Da dos razones.
2. Clasificá estas relaciones (1 a 1, 1 a N o N a M): país y capital (suponé que cada país tiene una sola); cliente y pedidos; autores y libros; equipo de fútbol y jugadores en un torneo.
3. En una relación 1 a N entre clientes y pedidos, ¿en qué tabla va la clave foránea? ¿Por qué no en la otra?
4. Diseñá la tabla intermedia para actores y películas. ¿Qué columnas tiene? ¿Qué representa una fila?
5. Explicá con tus palabras qué pasa si en `canciones` hay una fila con `artista_id` = 99 y no existe el artista 99.

---

## Respuestas

1. Porque se repite (hay muchas personas con el mismo nombre) y porque puede cambiar o escribirse distinto (con o sin tilde, con un segundo nombre). Una clave primaria tiene que ser única y estable.
2. País y capital: 1 a 1. Cliente y pedidos: 1 a N. Autores y libros: N a M. Equipo y jugadores en un torneo: 1 a N (cada jugador juega para un solo equipo en ese torneo).
3. En `pedidos` (`pedidos.cliente_id`), porque cada pedido tiene un solo cliente: entra en una columna. Si la pusieras en `clientes`, un cliente con 10 pedidos necesitaría 10 columnas, o 10 filas repetidas.
4. Por ejemplo, `actuaciones` con `actor_id` (apunta a actores), `pelicula_id` (apunta a películas) y, si querés, `personaje`. Cada fila es "tal actor actuó en tal película". La clave primaria puede ser la pareja (`actor_id`, `pelicula_id`) o un `id` propio.
5. Queda una fila "huérfana": dice que la canción es de alguien que no existe. Si la base tiene declarada la clave foránea, no te deja guardarla. Eso es la integridad referencial: la base cuida que las conexiones entre tablas sean reales.
