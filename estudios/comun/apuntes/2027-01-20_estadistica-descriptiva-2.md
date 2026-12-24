# Estadística descriptiva II: rango, desvío, cuartiles y valores atípicos

- **Carreras:** las tres. LAyGD: Introducción al Análisis y Gestión de Datos (2.º cuatrimestre de 1.er año). UNdeC: Probabilidad y Estadística (Ciencia de Datos, 1.er cuatrimestre).
- **Fuente:** elaboración propia para Night. Los minutos salen de la tabla `sesiones` de la base de práctica (son datos inventados) y las cuentas se comprobaron con un programa el 2026-12-24. Para practicar más: la unidad 1 de la [Guía de Estudio de Probabilidad y Estadística 2026](http://hdl.handle.net/11086/560226) de la UNC (ejercicios, casi sin teoría; no se volvió a consultar para este apunte).
- **Fecha:** 2026-12-24
- **Días del plan:** semana 6 (20 y 21 de enero de 2027). Antes: [Estadística descriptiva I](2027-01-13_estadistica-descriptiva-1.md).

## En palabras simples

La media te dice dónde está el centro, pero no cuenta toda la historia. Dos colectivos tardan 30 minutos en promedio. Uno tarda siempre entre 28 y 32. El otro, a veces 10 y a veces 50. Para llegar a un examen, no te da lo mismo.

Lo que falta es la **dispersión**: qué tan separados están los datos. Si es chica, la media representa bien al grupo. Si es grande, la media sola engaña.

Hay dos maneras de medirla. Una mira **qué tan lejos de la media** está cada dato: el desvío estándar. La otra **ordena los datos y los corta en cuartos**: los cuartiles.

## Conceptos clave

- **Rango:** el máximo menos el mínimo. Es rápido, pero depende de solo dos datos.
- **Desviación de un dato:** el dato menos la media. Si las sumás todas, siempre da 0, porque las de arriba compensan a las de abajo.
- **Varianza:** el promedio de las desviaciones **al cuadrado**. Al elevar al cuadrado, dejan de compensarse. Queda en unidades raras: minutos al cuadrado.
- **Desvío estándar:** la raíz cuadrada de la varianza. Vuelve a las unidades de los datos. Dice, más o menos, **a qué distancia de la media suelen estar los datos**.
- **¿Dividir por n o por n − 1?**
  - si tenés **todos** los casos que te interesan (la población), dividís por *n*;
  - si tenés una **muestra** y querés estimar el desvío de toda la población, dividís por *n − 1*. Los datos quedan más cerca de su propia media que de la verdadera, así que dividir por *n* daría un poco de menos. Restar 1 lo corrige.
- **Cuartiles:** cortan los datos **ordenados** en cuatro partes. Hasta **Q1** está más o menos el 25 %; hasta **Q2**, el 50 % (es la mediana); hasta **Q3**, el 75 %.
- **Percentiles:** lo mismo, en 100 partes. Q1 es el percentil 25. Estar en el percentil 90 es tener por debajo a cerca del 90 % del grupo.
- **Rango intercuartílico (RIC):** Q3 − Q1. Es lo que ocupa la mitad central de los datos.
- **Valor atípico:** un dato muy lejos del resto. La regla más usada marca los que están por debajo de *Q1 − 1,5 · RIC* o por encima de *Q3 + 1,5 · RIC*.
- **Diagrama de caja (*boxplot*):** el dibujo de los cuartiles. La caja va de Q1 a Q3, una línea adentro marca la mediana, los "bigotes" llegan hasta el último dato que no es atípico, y los atípicos van como puntos sueltos.

**Qué usar:** media con desvío, si los datos son parejos. Mediana con RIC, si hay valores extremos.

## Un ejemplo

### 1. El desvío, paso a paso

Los dos colectivos, con 5 viajes cada uno. Los dos tienen media 30.

- **A:** 28, 29, 30, 31, 32.
- **B:** 10, 20, 30, 40, 50.

| | A | B |
|---|---|---|
| Rango | 4 | 40 |
| Desviaciones | −2, −1, 0, 1, 2 | −20, −10, 0, 10, 20 |
| Al cuadrado | 4, 1, 0, 1, 4 | 400, 100, 0, 100, 400 |
| Suma | 10 | 1.000 |
| Varianza (÷ 5) | 2 | 200 |
| **Desvío (raíz)** | **1,41 min** | **14,14 min** |

La misma media, y el B es diez veces más disperso. Si los 5 viajes son una muestra de todos los que hace el colectivo, se divide por 4: los desvíos dan 1,58 y 15,81.

### 2. Los cuartiles

Los 13 tiempos de estudio, ya ordenados:

15, 20, 25, **30**, 30, 30, **35**, 40, 40, **45**, 45, 50, 60

1. **Mediana (Q2):** el 7.º dato, 35.
2. **Q1:** la mediana de la mitad de abajo, contando también el 35: 15, 20, 25, **30**, 30, 30, 35. Da **30**.
3. **Q3:** la mediana de la mitad de arriba, contando también el 35: 35, 40, 40, **45**, 45, 50, 60. Da **45**.
4. **RIC:** 45 − 30 = **15**. La mitad central de las sesiones entra en 15 minutos.

**Ojo:** hay más de una manera de calcular cuartiles. Si no contás la mediana en las mitades, Q1 da 27,5. Las dos son válidas: aclará cuál usaste. En un examen, usá la de la cátedra.

### 3. Buscar valores atípicos

- Límite de abajo: 30 − 1,5 × 15 = **7,5**.
- Límite de arriba: 45 + 1,5 × 15 = **67,5**.

Todas las sesiones están adentro: no hay atípicos. El diagrama de caja:

```
 15        30   35      45         60
  |--------[====|========]----------|
 mín       Q1  med      Q3         máx
```

Ahora, el error de la semana pasada: la de 60 quedó anotada como 300.

| | Original | Con el 300 |
|---|---|---|
| Media | 35,8 | 54,2 |
| Desvío (÷ n) | 12,1 | **71,6** |
| Mediana | 35 | 35 |
| RIC | 15 | 15 |

El 300 pasa el límite de 67,5: es **atípico**. El desvío se multiplicó por seis, y la mediana y el RIC ni se enteraron.

**Atípico no quiere decir error.** Primero se averigua: si es un error, se corrige. Si es real, se deja y se cuenta. Borrarlo solo porque molesta es hacer trampa.

## Con Excel y con SQL

| Qué querés | Excel (con los datos en A2:A14) | Da |
|---|---|---|
| Rango | `=MAX(A2:A14)-MIN(A2:A14)` | 45 |
| Desvío, población (÷ n) | `=DESVEST.P(A2:A14)` | 12,07 |
| Desvío, muestra (÷ n − 1) | `=DESVEST.M(A2:A14)` | 12,56 |
| Q1 | `=CUARTIL.INC(A2:A14;1)` | 30 |
| Q3 | `=CUARTIL.INC(A2:A14;3)` | 45 |
| Percentil 90 | `=PERCENTIL.INC(A2:A14;0,9)` | 49 |

Existe también `CUARTIL.EXC`, que usa otra convención y acá da 27,5 para Q1. El gráfico de cajas de Excel deja elegir entre mediana inclusiva y exclusiva, así que puede no coincidir con tu cuenta.

En SQL, la varianza sale con un truco: el promedio de los cuadrados, menos el cuadrado del promedio.

```sql
SELECT ROUND(AVG(minutos * minutos) - AVG(minutos) * AVG(minutos), 1) AS varianza
FROM sesiones;
```

Da 145,6, y su raíz es 12,07. Otras bases, como PostgreSQL, ya traen funciones para el desvío.

## Para qué te sirve

- **En la LAyGD:** el desvío aparece en casi todo lo que sigue: distribución normal, muestreo, estimación y regresión.
- **Para trabajar con datos:** un informe serio nunca da un promedio solo. Da el promedio **y** la dispersión.
- **Para revisar datos:** la regla del RIC es una forma rápida de encontrar errores de carga.

## Preguntas de práctica

1. Con los datos 4, 8, 6, 5 y 7, calculá el rango, la media, la varianza y el desvío, dividiendo por *n*.
2. Dos empresas de envíos tardan 30 minutos de media. El desvío de una es 2 y el de la otra es 12. ¿Cuál elegís si prometiste una hora de entrega? ¿Por qué?
3. Explicá con tus palabras **por qué** se elevan al cuadrado las desviaciones antes de promediarlas, y por qué al final se saca la raíz.
4. Las edades de la semana pasada: 18, 19, 19, 20, 22, 25 y 45. Calculá Q1, Q3 y el RIC contando la mediana en las dos mitades. ¿Hay alguna edad atípica?
5. Escribí la consulta que muestra, para cada `area` de `sesiones`, la cantidad de sesiones, el rango y la varianza de los minutos. ¿Qué área es la más pareja? Probala con "/sql".

---

## Respuestas

1. Rango: 8 − 4 = **4**. Media: 30 ÷ 5 = **6**. Desviaciones: −2, 2, 0, −1 y 1; al cuadrado: 4, 4, 0, 1 y 1, que suman 10. Varianza: 10 ÷ 5 = **2**. Desvío: √2 ≈ **1,41**.
2. La del desvío 2. Las dos tardan lo mismo en promedio, pero la primera casi siempre llega cerca de los 30 minutos. Con la otra, los tiempos varían mucho más y es más difícil cumplir.
3. Sin el cuadrado, las desviaciones positivas y negativas se cancelan y siempre suman 0, aunque los datos estén muy separados. El cuadrado las hace a todas positivas (y les da más peso a las grandes). La raíz vuelve a las unidades de los datos: de minutos al cuadrado a minutos.
4. La mediana es 20. Mitad de abajo: 18, 19, 19, 20, así que **Q1 = 19**. Mitad de arriba: 20, 22, 25, 45, así que **Q3 = 23,5**. **RIC = 4,5**. Límites: 19 − 6,75 = 12,25 y 23,5 + 6,75 = 30,25. **45 es atípica.** No es un error: es una persona que estudia a los 45.
5. Una forma:

   ```sql
   SELECT area,
          COUNT(*) AS sesiones,
          MAX(minutos) - MIN(minutos) AS rango,
          ROUND(AVG(minutos * minutos) - AVG(minutos) * AVG(minutos), 1) AS varianza
   FROM sesiones
   GROUP BY area
   ORDER BY varianza DESC;
   ```

   Salen Lógica (6 sesiones, rango 45, varianza 211,8), Excel (4; 30; 129,7) y Conjuntos (3; 5; 5,6). La más pareja es **Conjuntos**, aunque con solo 3 sesiones no conviene sacar grandes conclusiones.
