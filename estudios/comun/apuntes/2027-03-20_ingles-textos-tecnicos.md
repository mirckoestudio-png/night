# Inglés: cómo leer textos técnicos

- **Carreras:** Inglés (Desarrollo Web, UNdeC). Sirve para leer documentación en las tres carreras.
- **Fuente:** elaboración propia para Night. Los textos de práctica son frases cortas de la documentación oficial de PostgreSQL 17, ["Data Definition"](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/ddl.sgml) y ["Window Functions"](https://github.com/postgres/postgres/blob/REL_17_STABLE/doc/src/sgml/advanced.sgml) (consultadas el 2026-12-24). **Las estrategias y la gramática son un resumen propio, sin fuente externa consultada:** las páginas universitarias que busqué no abrieron. Contrastalo con el material de la cátedra.
- **Fecha:** 2026-12-24
- **Días del plan:** 20/3

## En palabras simples

Leer un texto técnico en inglés **no es traducir palabra por palabra**. Es sacar la información que buscás, aunque no entiendas todo.

Tenés ventaja: muchas palabras técnicas se parecen al español, y el inglés técnico usa oraciones ordenadas y repetidas.

## Conceptos clave

### Tres formas de leer

1. **Pantallazo (*skimming*):** títulos, primera oración de cada párrafo, imágenes. ¿De qué trata?
2. **Búsqueda (*scanning*):** pasás la vista buscando **un** dato: un número, un nombre.
3. **Lectura detallada:** solo la parte que te sirve.

### Antes de ir al diccionario

- **Palabras transparentes:** *function, column, constraint, result.*
- **Falsos amigos:** *actually* = en realidad; *library* = biblioteca; *to support* = admitir; *eventually* = al final; *to realize* = darse cuenta.
- **El contexto:** ¿es un verbo o un nombre? ¿Algo bueno o un problema?
- **Prefijos y terminaciones:** *un-* y *non-* niegan; *re-* es "otra vez"; *-less*, "sin"; *-ful*, "con"; *-er*, quien hace.

### La gramática que más aparece

| Forma | Ejemplo | Cómo se lee |
|---|---|---|
| **Grupo de sustantivos: al revés** | *database table column* | columna de la tabla de la base de datos |
| **Voz pasiva** | *the row is deleted* | la fila se borra |
| **-ing al principio** | *Creating a table* | crear una tabla / cómo crear |
| **Imperativo** | *Click, Run, Note that* | hacé clic, ejecutá, fijate que |
| **Condicional** | *if you omit it, …* | si lo omitís, … |

**En un grupo de sustantivos, el importante es el último.** Empezá a leer por el final.

**Los modales cambian todo en un manual:** *must* = obligatorio; *must not* = prohibido; *should* = recomendado; *can / may* = se puede; ***don't have to*** = no hace falta (no es una prohibición).

### Conectores: las señales de tránsito

- **Contraste:** *however, but, although, instead* (en cambio), *unlike* (a diferencia de).
- **Causa y efecto:** *because, so, therefore, thus.*
- **Ejemplo:** *for example, such as.*
- **Agregar:** *also, moreover, in addition.*

**Después de *however* suele venir lo importante.**

## Un ejemplo

*"A window function performs a calculation across a set of table rows that are somehow related to the current row. […] However, window functions do not cause rows to become grouped into a single output row."*

1. **Transparentes:** *function, calculation, related.*
2. **Grupo al revés:** *output row* = fila de salida.
3. **Conector:** *however* → viene el contraste con lo que ya conocés.
4. **Idea:** calcula con filas relacionadas, **pero no las junta en una sola**. Es la diferencia con GROUP BY.

Entendiste sin traducir todo.

## Para qué te sirve

- La documentación más completa y los mensajes de error suelen estar en inglés: *no such column*, *syntax error near*.

## Preguntas de práctica

1. ¿Cómo leés *primary key constraint* y *user input validation*?
2. *"You must specify a name."* / *"You don't have to specify a name."* ¿Qué diferencia hay?
3. *The library actually supports it.* ¿Qué quiere decir?
4. ¿Qué indica *unlike* al principio de una oración?
5. Explicá con tus palabras por qué conviene mirar primero los títulos y no arrancar por la primera línea.

---

## Respuestas

1. Restricción de clave primaria. Validación de la entrada (o de los datos ingresados) del usuario.
2. En la primera es obligatorio poner un nombre. En la segunda no hace falta, pero se puede.
3. "En realidad, la biblioteca lo admite." Tres trampas: ni librería, ni actualmente, ni soportar.
4. Que va a marcar una diferencia: "a diferencia de…".
5. Porque si sabés de qué trata, adivinás mejor las palabras que no conocés y podés ir directo a la parte que te sirve.
