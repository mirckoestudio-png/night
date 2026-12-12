# Conjuntos: unión, intersección, diferencia y el puente hacia SQL

- **Carreras:** las tres. Es la matemática de las bases de datos: una tabla es un conjunto de filas. LAyGD: que se vea en Introducción al Álgebra está **por confirmar** (el programa 2026 del sitio de estudiantes, que no es oficial, nombra lógica, relaciones y combinatoria, vectores y sistemas).
- **Fuente:** elaboración propia para Night, a partir del plan (semana 1). Para leer más (consultado el 2026-12-12): [Lógica y conjuntos, Facultad de Ingeniería de la Universidad de la República (Uruguay)](https://www.fing.edu.uy/tecnoinf/mvd/cursos/mdl1/material/teo/buceo_noct/mdl1-logicaConjuntos.pdf).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** 15 (Conjuntos I) y 16 de diciembre (Conjuntos II)

## En palabras simples

Un **conjunto** es una colección de cosas distintas, sin orden y sin repetidos: {Lógica, Excel, SQL}. Cada cosa es un **elemento** del conjunto.

Con dos conjuntos se pueden hacer tres preguntas básicas: ¿qué hay en alguno de los dos? (**unión**), ¿qué hay en los dos a la vez? (**intersección**) y ¿qué hay en uno pero no en el otro? (**diferencia**). Se dibujan con **diagramas de Venn**: dos círculos que se pisan.

Estas operaciones son la lógica de la semana 1 con otra ropa: la unión es un O, la intersección es un Y y el complemento es un NO.

## Conceptos clave

- **Elemento (∈):** "SQL ∈ A" se lee "SQL pertenece a A".
- **Subconjunto (⊆):** A ⊆ B si todo elemento de A también está en B.
- **Conjunto vacío (∅):** el que no tiene elementos.
- **Conjunto universal (U):** todo lo que se está considerando (por ejemplo, todas las materias de la carrera).
- **Unión (A ∪ B):** lo que está en A, en B o en los dos. Es el O.
- **Intersección (A ∩ B):** lo que está en A y en B a la vez. Es el Y.
- **Diferencia (A − B):** lo que está en A pero no en B. Ojo: A − B no es lo mismo que B − A.
- **Complemento (Aᶜ):** lo que está en el universal pero no en A. Es el NO.
- **Cardinal (#A):** cuántos elementos tiene A. Para contar una unión sin contar dos veces lo compartido: #(A ∪ B) = #A + #B − #(A ∩ B). En otros materiales el cardinal se escribe n(A) o |A|: es lo mismo.

## Un ejemplo

A = temas que vas a estudiar en el verano = {Lógica, Excel, SQL, Estadística}
B = temas que estudia otra persona del ingreso = {SQL, Modelado, Estadística, Redes}

- A ∪ B = {Lógica, Excel, SQL, Estadística, Modelado, Redes}: 6 elementos.
- A ∩ B = {SQL, Estadística}: lo que tienen en común.
- A − B = {Lógica, Excel}.
- B − A = {Modelado, Redes}.
- Comprobación con la fórmula: #(A ∪ B) = 4 + 4 − 2 = 6. Coincide.

## Para qué te sirve

- **SQL:** una tabla es un conjunto de filas, y una consulta elige un subconjunto. Filtrar con `WHERE a AND b` es quedarte con la intersección; con `OR`, con la unión; con `NOT`, con el complemento. Ojo: las filas con el dato vacío (NULL) no entran ni con la condición ni con su `NOT`; eso se ve en enero.
- SQL también tiene las operaciones con esos nombres: `UNION` (unión), `INTERSECT` (intersección) y `EXCEPT` (diferencia). `UNION` saca los repetidos, como un conjunto; `UNION ALL` los deja.
- **Estadística:** la probabilidad (semana 7) se calcula con estas mismas operaciones. La fórmula del cardinal de la unión vuelve casi igual.

## Preguntas de práctica

1. A = {1, 2, 3, 4} y B = {3, 4, 5}. Calculá A ∪ B, A ∩ B, A − B y B − A.
2. ¿Cuál es la diferencia entre "SQL ∈ A" y "{SQL} ⊆ A"?
3. ¿Qué operación de conjuntos corresponde a "estudiantes mayores de 18 Y que viven en San Luis"? ¿Y si cambiás el Y por un O?
4. En un curso de 30 personas, 18 usan Excel, 12 usan Google Sheets y 5 usan las dos. ¿Cuántas usan al menos una? ¿Cuántas no usan ninguna?
5. Explicá con tus palabras por qué, en general, A − B y B − A dan resultados distintos. Usá un ejemplo tuyo. ¿En qué caso dan lo mismo?

---

## Respuestas

1. A ∪ B = {1, 2, 3, 4, 5}. A ∩ B = {3, 4}. A − B = {1, 2}. B − A = {5}.
2. ∈ habla de un **elemento**: SQL es una de las cosas que hay en A. ⊆ habla de un **conjunto**: el conjunto que tiene solo a SQL está metido dentro de A. Si SQL está en A, las dos son verdaderas a la vez; lo que cambia es qué se compara: una cosa con un conjunto, o dos conjuntos.
3. Con Y es la **intersección** de "mayores de 18" y "viven en San Luis". Con O es la **unión**: alcanza con cumplir una de las dos.
4. Al menos una: 18 + 12 − 5 = 25 (las 5 que usan las dos se contaban dos veces). Ninguna: 30 − 25 = 5.
5. Porque la diferencia mira desde un lado: A − B es "lo mío que vos no tenés" y B − A es "lo tuyo que yo no tengo". Por ejemplo, si vos viste {Lost, Dark} y otra persona vio {Dark, Merlí}, tu diferencia es {Lost} y la suya es {Merlí}. Dan lo mismo solo cuando A y B son iguales: las dos diferencias quedan vacías.
