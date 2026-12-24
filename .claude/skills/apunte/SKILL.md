---
name: apunte
description: Escribe un apunte de estudio con el formato de Night (encabezado, resumen simple, conceptos clave, ejemplo, 5 preguntas con las respuestas al final) a partir de un tema o material. Usala cuando la persona diga "/apunte", "haceme un apunte", "resumime este tema", o después de procesar material nuevo.
---

# Apunte con el formato de Night

## Dónde va

- En `estudios/<carpeta>/.../apuntes/AAAA-MM-DD_tema-corto.md` (minúsculas, guiones, sin tildes).
- Si el tema sirve para más de una carrera o ingreso (matemática, lógica, estadística, SQL, comprensión de textos), va en `estudios/comun/apuntes/`. Lo que se repite se estudia una sola vez.
- **Sumalo al índice de todos los apuntes**, en `estudios/comun/README.md`, y a ningún otro lado: las fichas de las carreras solo enlazan ese índice. Si el tema está en `estudios/comun/apuntes-a-buscar.md`, tildalo ahí.

## Plantilla

```markdown
# <Tema>

- **Carreras:** <LAyGD / Ciencia de Datos / Desarrollo Web / ingreso…>
- **Fuente:** <link y fecha de consulta, o "lo mandó la persona el AAAA-MM-DD">
- **Fecha:** AAAA-MM-DD
- **Días del plan:** <las fechas de sus temas en PLAN_TEMAS, si ya los tiene>

## En palabras simples
<3 a 6 oraciones, como para alguien que nunca lo vio. Sin tecnicismos sin explicar.>

## Conceptos clave
- **<concepto>:** <qué es, en una línea>

## Un ejemplo
<un ejemplo de la vida diaria o de datos, resuelto paso a paso>

## Para qué te sirve
<la conexión con SQL, estadística o la carrera, si la hay>

## Preguntas de práctica
1. …
2. …
3. …
4. …
5. …

---

## Respuestas
1. …
```

## Reglas

- No lleva "Estado": lo que la persona ya estudió se marca en Night → Temas, que es el único lugar.

- Escribilo en español rioplatense, con vos, y con formas neutras.
- Explicá con tus palabras: **no copies** párrafos del material (el repositorio es público y el material tiene derechos de autor).
- Las respuestas van **al final**, después de una línea `---`, para que la persona intente antes de mirar.
- Las preguntas, de menor a mayor dificultad. Por lo menos una tiene que pedir "explicalo con tus palabras" o "¿por qué?".
- Si algo de la fuente no se entiende o no se pudo leer, marcalo **por confirmar**.
- Después del apunte, ofrecé crear tarjetas de repaso (habilidad `repaso`) cuando la persona lo haya estudiado.
