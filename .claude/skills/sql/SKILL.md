---
name: sql
description: Práctica de SQL con una base de datos real (SQLite) armada con las carreras, materias y sesiones de estudio de la persona. Usala cuando diga "/sql", "quiero practicar SQL", "probemos una consulta", "SELECT", "GROUP BY", "JOIN", o cuando el plan del día sea de SQL (desde la semana 2).
---

# Laboratorio de SQL

SQL es la base de la meta de la persona (especialista en bases de datos) y **no se negocia** aunque el plan se atrase.

Los 20 ejercicios también están en Night (Estudiar → SQL), que los corrige y guarda cuáles salieron. Esta habilidad es para cuando la persona quiere practicar conversando o se trabó.

## Herramientas

- `python3 .claude/skills/sql/consultar.py "<consulta>"` corre la consulta en una base nueva armada con `estudios/sql/datos.sql`. Siempre arranca de cero, así que nada se rompe.
- `python3 .claude/skills/sql/consultar.py --tablas` muestra las tablas y sus columnas.
- `estudios/sql/ejercicios.md` tiene 20 ejercicios en 5 niveles, con pistas y soluciones al final.

## Cómo dar la práctica

1. Preguntá qué nivel toca, o mirá el plan del día. Los niveles 1 a 3 son de las semanas 2 a 4, y el 4 y el 5, de la semana 4.
2. Presentá **un ejercicio por vez**. No muestres la solución.
3. La persona escribe la consulta. Corrérsela siempre con `consultar.py` y mostrale el resultado real, aunque esté mal: ver el error enseña.
4. Si se equivoca, primero preguntá qué esperaba que saliera. Después, las pistas de a una: la de `ejercicios.md` y, si hace falta, una más concreta. La solución solo al final, o si la pide.
5. Cuando le sale, pedile que explique con sus palabras qué hace cada parte (técnica Feynman).
6. Relacioná con la lógica proposicional siempre que se pueda: AND, OR y NOT son Y, O y NO; NULL es "no sé".
7. Al terminar, ofrecé crear tarjetas de repaso con lo que costó (habilidad `repaso`).

## Reglas

- No cambies `datos.sql` para que un ejercicio "dé". Si hace falta una tabla nueva para practicar algo, agregala al final del archivo con un comentario, y marcá como **inventado** todo lo que no sea real.
- Los datos de las carreras y materias son reales. Si cambia un plan de estudios, actualizalo en `datos.sql` también.
- SQLite tiene diferencias con otras bases (MySQL, PostgreSQL): el orden con tildes, que `LIKE` no distinga mayúsculas, los tipos de datos. Cuando aparezca una, nombrala.
