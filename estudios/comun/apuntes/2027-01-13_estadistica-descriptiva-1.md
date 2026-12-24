# Estadística descriptiva I: variables, frecuencias, gráficos, media, mediana y moda

- **Carreras:** las tres. LAyGD: Introducción al Análisis y Gestión de Datos (2.º cuatrimestre de 1.er año). UNdeC: Probabilidad y Estadística (Ciencia de Datos, 1.er cuatrimestre).
- **Fuente:** elaboración propia para Night. Los ejemplos salen de la tabla `sesiones` de la base de práctica (son datos inventados) y las cuentas se comprobaron con un programa el 2026-12-24. Para practicar más: la unidad 1 de la [Guía de Estudio de Probabilidad y Estadística 2026](http://hdl.handle.net/11086/560226) de la UNC (ejercicios, casi sin teoría; no se volvió a consultar para este apunte).
- **Fecha:** 2026-12-24
- **Días del plan:** semana 5 (13 y 14 de enero de 2027). Antes: [SQL II](2027-01-01_sql-group-by-having.md) y [tablas dinámicas y gráficos](2027-01-04_excel-tablas-dinamicas-y-graficos.md). Después: [Estadística descriptiva II](2027-01-20_estadistica-descriptiva-2.md), sobre qué tan dispersos están los datos.

## En palabras simples

La **estadística descriptiva** toma muchos datos sueltos y los resume para que se entiendan. No adivina ni predice: **describe** lo que hay.

Se hace en tres pasos. Primero mirás **qué tipo de dato** tenés, porque eso decide qué podés hacer. Después **contás** cuántas veces aparece cada valor. Y al final buscás **un número que represente al grupo**: la media, la mediana o la moda.

Las tres son "el centro" de los datos, pero contestan cosas distintas. Saber cuál usar es más importante que saber calcularlas.

## Conceptos clave

- **Población y muestra:** la población es todo el grupo que te interesa. La muestra es la parte que mirás.
- **Variable:** lo que anotás de cada caso. En una tabla, cada columna es una variable y cada fila es un caso.

| Tipo de variable | Qué es | Ejemplo |
|---|---|---|
| **Cualitativa nominal** | Categorías sin orden | el área que estudiaste |
| **Cualitativa ordinal** | Categorías con orden | comprensión, del 1 al 5 |
| **Cuantitativa discreta** | Se cuenta | cantidad de materias |
| **Cuantitativa continua** | Se mide | el tiempo de estudio |

- **Ojo con los números que no son cantidades:** un número de legajo o un código postal es una etiqueta (nominal). Promediarlos no significa nada.
- **Frecuencia absoluta:** cuántas veces aparece un valor.
- **Frecuencia relativa:** la absoluta dividida por el total. Se suele mostrar en porcentaje.
- **Frecuencia acumulada:** la suma de las frecuencias hasta ese valor. Solo tiene sentido si los valores tienen orden.
- **Gráfico de barras:** para categorías o para valores que se cuentan. Las barras van separadas.
- **Histograma:** para datos que se miden. Se arman **intervalos** (de 15 a 30 minutos, de 30 a 45…) y las barras van pegadas.
- **Media (promedio):** la suma dividida por la cantidad. Usa todos los datos, y por eso un valor muy raro la arrastra.
- **Mediana:** el valor del medio con los datos **ordenados**. Si la cantidad es par, es el promedio de los dos del medio. Aguanta los valores raros.
- **Moda:** el valor que más se repite. Es la única que sirve para categorías sin orden. Puede haber más de una, o ninguna.

## Un ejemplo

### 1. Una tabla de frecuencias

La comprensión de tus sesiones de práctica. Hay 13 sesiones, pero 2 no tienen nota: se trabaja con **11 datos**, y se avisa que faltan 2.

| Comprensión | Absoluta | Relativa | Acumulada | Relativa acumulada |
|---|---|---|---|---|
| 2 | 2 | 18,2 % | 2 | 18,2 % |
| 3 | 3 | 27,3 % | 5 | 45,5 % |
| 4 | 5 | 45,5 % | 10 | 90,9 % |
| 5 | 1 | 9,1 % | 11 | 100 % |

Cómo se lee: el 45,5 % de las sesiones con nota tuvo un 3 o menos. (Si sumás los porcentajes redondeados da 100,1: es por el redondeo.)

- **Moda:** 4, la que más aparece.
- **Mediana:** con 11 datos, el del medio es el 6.º. Hasta el valor 3 hay 5 datos, así que el 6.º es un **4**.
- **Media:** 38 ÷ 11 = 3,45. Mucha gente la usa con escalas del 1 al 5, pero cuidado: supone que la distancia entre 2 y 3 es la misma que entre 4 y 5. En una variable ordinal, la mediana es más segura.

### 2. Los minutos de estudio

Los 13 datos, ya ordenados:

15, 20, 25, 30, 30, 30, **35**, 40, 40, 45, 45, 50, 60

- **Media:** 465 ÷ 13 = 35,8 minutos.
- **Mediana:** el 7.º dato, **35** minutos.
- **Moda:** 30 minutos (aparece 3 veces).

Para el **histograma**, los agrupo. Cada intervalo incluye el primer número y no el último, salvo el último intervalo, que incluye los dos:

| Minutos | Sesiones |
|---|---|
| de 15 a 30 | 3 |
| de 30 a 45 | 6 |
| de 45 a 60 | 4 |

### 3. Qué pasa si hay un valor raro

Te olvidaste el cronómetro prendido y la sesión de 60 minutos quedó anotada como 300:

- la **media** pasa de 35,8 a **54,2** minutos (705 ÷ 13);
- la **mediana** sigue en **35**.

Un solo dato movió la media casi 20 minutos. Por eso, cuando la media y la mediana dan muy distinto, hay que mirar los datos: puede haber un error o un caso extremo.

## Con Excel y con SQL

| Qué querés | Excel (con los datos en A2:A14) | SQL |
|---|---|---|
| Media | `=PROMEDIO(A2:A14)` | `AVG(minutos)` |
| Mediana | `=MEDIANA(A2:A14)` | SQLite, en su versión común, no trae una función |
| Moda | `=MODA.UNO(A2:A14)` | contar con `GROUP BY` y ordenar |
| Frecuencia de un valor | `=CONTAR.SI(A2:A14;30)` | `GROUP BY` y `COUNT(*)` |

Una tabla de frecuencias **es** un `GROUP BY`, y también es una tabla dinámica.

## Para qué te sirve

- **En la LAyGD:** la estadística es el centro de la carrera (13 de sus 30 materias). Esto es la base.
- **Para leer noticias:** si un sueldo "promedio" es alto, preguntá por la mediana. Pocos sueldos enormes suben la media de todos.
- **Para trabajar con datos:** antes de cualquier análisis se mira qué tipo de variable es cada columna, cuántos datos faltan y si hay valores raros.

## Preguntas de práctica

1. ¿De qué tipo es cada variable? a) la sigla de una carrera; b) cuántas materias rendiste; c) tu altura; d) el puesto en una carrera de 5 km; e) tu número de legajo.
2. Las edades de 7 estudiantes son 25, 19, 18, 45, 20, 19 y 22. Calculá la media, la mediana y la moda. ¿Cuál describe mejor al grupo?
3. Explicá con tus palabras **por qué** un valor extremo cambia mucho la media y casi nada la mediana.
4. Se preguntó a 20 personas cuántos hermanos tienen: 0 (4 personas), 1 (8 personas), 2 (6 personas) y 3 (2 personas). ¿Qué porcentaje tiene 1 o menos? ¿Cuánto dan la moda, la mediana y la media?
5. Escribí la consulta que arma la tabla de frecuencias de `area` en `sesiones` (13 filas), con la absoluta y el porcentaje con un decimal. Probala con "/sql".

---

## Respuestas

1. a) cualitativa nominal; b) cuantitativa discreta; c) cuantitativa continua; d) cualitativa ordinal: el orden importa, pero entre el 1.º y el 2.º no hay siempre la misma distancia; e) cualitativa nominal: es una etiqueta.
2. Ordenadas: 18, 19, 19, **20**, 22, 25, 45. Media: 168 ÷ 7 = **24**. Mediana: **20**. Moda: **19**. La mediana describe mejor al grupo: 5 de las 7 personas tienen menos de 24 años, porque la de 45 sube la media.
3. La media suma todos los valores, así que uno enorme agrega mucho a la cuenta. La mediana solo mira quién quedó en el medio de la fila: si el último pasa de 60 a 300, sigue siendo el último y el del medio no cambia.
4. Con 1 o menos: 4 + 8 = 12 de 20, el **60 %**. Moda: **1**. Mediana: con 20 datos se promedian el 10.º y el 11.º; los dos son 1, así que da **1**. Media: (0 × 4 + 1 × 8 + 2 × 6 + 3 × 2) ÷ 20 = 26 ÷ 20 = **1,3** hermanos.
5. Una forma:

   ```sql
   SELECT area,
          COUNT(*) AS absoluta,
          ROUND(100.0 * COUNT(*) / 13, 1) AS porcentaje
   FROM sesiones
   GROUP BY area
   ORDER BY absoluta DESC;
   ```

   Salen Lógica (6; 46,2 %), Excel (4; 30,8 %) y Conjuntos (3; 23,1 %). Va `100.0` con decimal porque SQLite, al dividir dos enteros, corta los decimales: con `100` daría 46, 30 y 23. En la semana 7 vas a aprender a no escribir el 13 a mano.
