# Inecuaciones: "al menos", "como máximo" y los intervalos

- **Carreras:** LAyGD, ingreso 2027 (Unidad 2 del cuadernillo, sección 2.5, y varios problemas del Trabajo Práctico 2). Vuelve en Cálculo I.
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), sección 2.5 y Trabajo Práctico 2, consultado el 2026-12-12. Apoyo: las inecuaciones del capítulo 1 de [Antromática](https://sedici.unlp.edu.ar/handle/10915/61142) (UNLP).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 8 (del 29 de enero al 4 de febrero de 2027). Antes: [ecuaciones](../../../comun/apuntes/2027-01-26_ecuaciones.md) y [oferta y demanda](2027-01-22_oferta-y-demanda.md).

## En palabras simples

Una **inecuación** es como una ecuación, pero en vez de "=" tiene un **menor** o un **mayor**. Aparece cada vez que un problema dice "**al menos**", "**como máximo**", "**hasta**" o "**más de**".

En vez de una solución, casi siempre tiene **muchísimas**: todos los números de un tramo de la recta. Por ejemplo: "hay que vender **100 tazas o más**". Ese tramo se llama **intervalo**.

Se resuelve igual que una ecuación, con **una sola regla nueva**: si multiplicás o dividís por un número **negativo**, el signo **se da vuelta**.

## Conceptos clave

- **Los signos:**
  - *<* "menor que";
  - *>* "mayor que";
  - *≤* "menor o igual que";
  - *≥* "mayor o igual que".
- **Traducir del enunciado:**
  - "al menos", "como mínimo", "no menos de" → **≥**;
  - "como máximo", "a lo sumo", "hasta", "no más de" → **≤**;
  - "más de", "supera" → **>**;
  - "menos de", "no llega a" → **<**;
  - "entre 3 y 10" → *3 < x < 10* (o con ≤, según si incluye los extremos).
- **Lo que se puede hacer sin cambiar nada:**
  - sumar o restar lo mismo en los dos lados;
  - multiplicar o dividir por un número **positivo**.
- **La regla nueva:** al multiplicar o dividir por un número **negativo**, **el signo se da vuelta**. Por qué: −2 es menor que 3, pero si multiplico los dos por −1 queda 2 y −3, y ahora 2 es **mayor** que −3.
- **Intervalos:** son la forma de escribir la solución.
  - **[ ]**, corchete: el extremo **está incluido** (≤ o ≥). En la recta se marca con un punto lleno;
  - **( )**, paréntesis: el extremo **no está incluido** (< o >). Se marca con un punto vacío;
  - el infinito (∞) siempre va con paréntesis.

  Ejemplos: *x ≤ 4* es *(−∞; 4]*, y *2 < x ≤ 5* es *(2; 5]*.
- **El contexto restringe:** si *q* son unidades, solo sirven enteros mayores o iguales a 0. "*q ≥ 99,5*" se contesta "a partir de **100** unidades".
- **Inecuaciones con una parábola:** si la utilidad es una parábola y pedís "utilidad al menos *k*", la solución es el tramo donde la parábola está **por encima** de la altura *k*. Se buscan los dos puntos de corte (con la resolvente o con GeoGebra) y se mira el gráfico.

## Un ejemplo

**Lineal:** un emprendimiento vende tazas a $9.000. Cada una le cuesta $5.500 de material y tiene $210.000 de costos fijos por mes. ¿Cuántas tazas tiene que vender para ganar **al menos** $140.000?
1. *q*: tazas vendidas en el mes.
2. Utilidad: *U = 9.000q − 5.500q − 210.000 = 3.500q − 210.000*.
3. "Al menos" es ≥: ***3.500q − 210.000 ≥ 140.000***.
4. Sumo 210.000: *3.500q ≥ 350.000*. Divido por 3.500, que es **positivo**, así que el signo queda igual: ***q ≥ 100***.
5. Respuesta: tiene que vender **100 tazas o más** por mes. Control: con 100, *U = 350.000 − 210.000 = 140.000*, justo lo pedido.

**Con un número negativo:** *5 − 2x > 11*
- resto 5: *−2x > 6*;
- divido por −2, **negativo**, y doy vuelta el signo: ***x < −3***;
- control: con *x = −4*, *5 + 8 = 13 > 11* ✔. Con *x = 0*, *5 > 11* es falso ✔: el 0 no tenía que estar.

**Con una parábola** (la utilidad del taller de [oferta y demanda](2027-01-22_oferta-y-demanda.md)): *U(q) = −40q² + 2.400q − 22.000*. ¿Para qué cantidades gana **al menos** $10.000?
- planteo: *−40q² + 2.400q − 22.000 ≥ 10.000* → *−40q² + 2.400q − 32.000 ≥ 0*;
- puntos de corte con la resolvente: *q = 20* y *q = 40*;
- la parábola abre hacia abajo, así que está por encima entre los dos cortes: ***20 ≤ q ≤ 40***, o sea, el intervalo *[20; 40]*;
- control: *U(20) = 10.000*, *U(30) = 14.000* (el máximo) y *U(40) = 10.000*. ✔

## Con GeoGebra

- En la vista CAS: `Resuelve(3500x - 210000 >= 140000)` da *x ≥ 100*. El "≥" se escribe `>=` y el "≤", `<=`.
- El cuadernillo resuelve así la desigualdad del presupuesto (*100q + 5.000 ≤ 7.000*).
- Para la parábola, graficá `U(x) = -40x^2 + 2400x - 22000` y `y = 10000`, y usá `Interseca`: ves los cortes y el tramo de arriba.

## Para qué te sirve

- **En el ingreso:** el Trabajo Práctico 2 tiene varios problemas de "al menos tal utilidad" o "como máximo tal presupuesto", y la restricción de presupuesto de [oferta y demanda](2027-01-22_oferta-y-demanda.md).
- **En SQL:** un `WHERE` es una inecuación. `WHERE minutos >= 60` es "al menos 60 minutos" y `WHERE comprension BETWEEN 3 AND 5` es *3 ≤ comprension ≤ 5*. Probalo en la base de práctica (`/sql`): `minutos > 60` y `minutos >= 60` no dan lo mismo, porque hay una sesión de 60 minutos justos. `BETWEEN` incluye los extremos, como el corchete.

## Preguntas de práctica

1. Traducí con una inecuación:
   - a) "tener al menos 18 años";
   - b) "gastar como máximo $50.000";
   - c) "cursar más de 3 y menos de 10 materias".
2. Resolvé *3x − 7 ≤ 11* y escribí la solución como intervalo.
3. Resolvé *4 − 3x < 19*. ¿En qué paso se da vuelta el signo? Controlá la respuesta con un número.
4. Un gimnasio cobra $6.000 la clase suelta o $48.000 el abono libre del mes. ¿A partir de cuántas clases por mes conviene el abono?
5. La utilidad de un negocio es *U(q) = −2q² + 600q − 20.000*. ¿Para qué cantidades la utilidad es al menos $20.000? Explicá con tus palabras **por qué** la respuesta es un tramo **entre** los dos puntos de corte y no "afuera" de ellos.

---

## Respuestas

1. a) *e ≥ 18*, con *e* la edad en años. b) *g ≤ 50.000*, con *g* el gasto en pesos. c) *3 < m < 10*, con *m* las materias, y *m* entero: entre 4 y 9 materias.
2. *3x ≤ 18* → ***x ≤ 6***. Como intervalo: *(−∞; 6]*. El 6 está incluido, por eso va el corchete.
3. Resto 4: *−3x < 15*. Divido por −3, **negativo**: el signo se da vuelta: ***x > −5***. Control: con *x = 0*, *4 < 19* es verdadero, y el 0 es mayor que −5 ✔. Con *x = −6*, *4 + 18 = 22 < 19* es falso, y −6 no es mayor que −5 ✔.
4. Con *c* las clases del mes, conviene el abono cuando *6.000c > 48.000* → *c > 8*. **A partir de 9 clases** conviene el abono. Con 8 clases da lo mismo (48.000 en los dos casos).
5. *−2q² + 600q − 20.000 ≥ 20.000* → *−2q² + 600q − 40.000 ≥ 0*. Dividiendo por −2 (y dando vuelta el signo): *q² − 300q + 20.000 ≤ 0*. Los cortes son *q = (300 ± √(90.000 − 80.000)) ÷ 2 = (300 ± 100) ÷ 2*, o sea, 100 y 200. La solución es ***100 ≤ q ≤ 200***.

   **Por qué es entre los cortes:** la utilidad es una parábola que abre hacia abajo, una "montaña". Toca la altura 20.000 en dos lugares (100 y 200) y en el medio está más arriba, con el máximo en 150. Afuera de esos dos puntos la montaña baja, así que la utilidad queda por debajo de 20.000. Si la parábola abriera hacia arriba, sería al revés.
