# Sistemas de ecuaciones: dos incógnitas, dos datos

- **Carreras:** LAyGD, ingreso 2027 (Unidad 2 del cuadernillo, sección 2.5). UNdeC: su ingreso también los trabaja (Lógica, clase 3, según el [temario de la UNdeC](../../UNdeC/ingreso/material/2026-12-11_cuadernillos-escuela-ingenieria.md)), si te toca hacerlo. Vuelven en Introducción al Álgebra (LAyGD), con el método de Gauss, según el [programa 2025](../../LAyGD/carrera/plan-de-estudios.md) (lo compartieron estudiantes; no es oficial).
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), sección 2.5, consultado el 2026-12-12. Apoyo: el capítulo de sistemas de [Matemática en las Ciencias Naturales](https://sedici.unlp.edu.ar/handle/10915/85078) (UNLP).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 8 (del 29 de enero al 4 de febrero de 2027). Antes: [ecuaciones](2027-01-26_ecuaciones.md).

## En palabras simples

A veces un problema tiene **dos cosas que no sabés**, por ejemplo, el precio de un alfajor y el de un turrón. Con un solo dato no alcanza: hay infinitas combinaciones posibles. Con **dos datos distintos**, sí.

Cada dato es una ecuación, y las dos juntas forman un **sistema**. Resolverlo es encontrar los valores que cumplen **las dos a la vez**.

Una ecuación con dos incógnitas, como *x + y = 5*, es una **recta** en el gráfico: todos sus puntos la cumplen. Dos ecuaciones son dos rectas, y la solución del sistema es **el punto donde se cruzan**.

## Conceptos clave

- **Ecuación lineal con dos incógnitas:** *ax + by = c* (con *a* y *b* que no sean 0 los dos). Tiene infinitas soluciones, todos los pares (*x*; *y*) de una recta.
- **Sistema de 2 × 2:** dos ecuaciones con dos incógnitas. Su solución es un **par** (*x*; *y*) que cumple las dos.
- **Los tres casos:**
  - **compatible determinado:** una sola solución. Las rectas se cortan en un punto;
  - **compatible indeterminado:** infinitas soluciones. Las dos ecuaciones son en realidad la misma recta (una es la otra multiplicada por un número);
  - **incompatible:** ninguna solución. Las rectas son **paralelas**: misma pendiente y distinta ordenada al origen (*b*).
- **Métodos para resolverlo:**
  - **sustitución:** despejás una incógnita de una ecuación y la reemplazás en la otra. Es el que usa el cuadernillo;
  - **igualación:** despejás la misma incógnita de las dos y las igualás;
  - **reducción (sumas y restas):** multiplicás una ecuación para que, al sumar o restar, se vaya una incógnita;
  - **gráfico:** dibujás las dos rectas y mirás dónde se cortan;
  - **con software:** en la vista CAS de GeoGebra, `Resuelve({ecuación 1, ecuación 2}, {x, y})`. La respuesta viene en el **mismo orden** en que pusiste las incógnitas.
- **Para qué aparece en el ingreso:**
  - encontrar la recta que pasa por dos puntos (incógnitas *m* y *b*). El cuadernillo lo usa así para la demanda y el costo;
  - el punto de equilibrio entre oferta y demanda;
  - problemas de "tantos de esto y tantos de aquello".
- **Más incógnitas:** con tres puntos se puede encontrar una parábola *y = ax² + bx + c*. Es un sistema de 3 × 3, y cuándo tiene solución está en [Modelos cuadráticos](../../LAyGD/ingreso/apuntes/2027-01-17_modelos-cuadraticos.md).

## Un ejemplo

En un kiosco, **2 alfajores y 3 turrones cuestan $5.400**, y **1 alfajor y 2 turrones cuestan $3.300**. ¿Cuánto cuesta cada uno?

**1. Incógnitas:** *a*: precio de un alfajor; *t*: precio de un turrón (en pesos).

**2. El sistema:**
- *2a + 3t = 5.400*
- *a + 2t = 3.300*

**3a. Por sustitución:** de la segunda, *a = 3.300 − 2t*. La reemplazo en la primera:
*2 · (3.300 − 2t) + 3t = 5.400* → *6.600 − 4t + 3t = 5.400* → *−t = −1.200* → ***t = 1.200***.
Después: *a = 3.300 − 2 · 1.200 =* ***900***.

**3b. Por reducción** (para comparar): multiplico la segunda por 2: *2a + 4t = 6.600*. Le resto la primera: *(2a + 4t) − (2a + 3t) = 6.600 − 5.400* → ***t = 1.200***. Mismo resultado.

**4. Verificar en las dos:** *2 · 900 + 3 · 1.200 = 1.800 + 3.600 = 5.400* ✔ y *900 + 2 · 1.200 = 3.300* ✔.

**5. Respuesta:** el alfajor cuesta **$900** y el turrón **$1.200**.

**En GeoGebra (CAS):** `Resuelve({2a + 3t = 5400, a + 2t = 3300}, {a, t})` da *{{a = 900, t = 1200}}*.

**Un caso sin solución:** *x + y = 5* y *2x + 2y = 12*. Si divido la segunda por 2, queda *x + y = 6*. Un mismo par no puede sumar 5 y 6 a la vez: es **incompatible**. En el gráfico son dos rectas paralelas.

## Para qué te sirve

- **En el ingreso:** encontrar rectas por dos puntos, equilibrios y problemas de mezclas o cantidades. GeoGebra lo resuelve rápido, pero tenés que saber **plantearlo** y **leer** la respuesta.
- **En la carrera:** según el programa 2025, en Introducción al Álgebra vas a resolver sistemas más grandes con el método de Gauss. Es la base de la regresión lineal con muchas variables.

**Video que recomienda el cuadernillo** (no lo pude ver: solo sé lo que dice el libro): [sistemas de ecuaciones lineales](https://youtu.be/oQQfG1zIPMc).

## Preguntas de práctica

1. ¿El par (2; 3) es solución del sistema *x + y = 5* y *2x − y = 1*? ¿Por qué?
2. Resolvé por sustitución: *y = 2x + 1* y *3x + y = 16*.
3. Resolvé por reducción: *x + y = 10* y *x − y = 4*.
4. Una obra de teatro vendió 120 entradas: generales a $8.000 y con descuento a $5.000. Recaudó $831.000. ¿Cuántas de cada tipo vendió?
5. ¿De qué tipo es el sistema *2x − y = 3* y *4x − 2y = 10*? Explicá con tus palabras **por qué**, pensando en cómo son las dos rectas.

---

## Respuestas

1. **Sí.** Cumple las dos: *2 + 3 = 5* ✔ y *2 · 2 − 3 = 1* ✔. Para ser solución tiene que cumplir **las dos** ecuaciones, no una sola.
2. Reemplazo *y* en la segunda: *3x + (2x + 1) = 16* → *5x = 15* → ***x = 3***, e *y = 2 · 3 + 1 =* ***7***. Verificación: *3 · 3 + 7 = 16* ✔.
3. Sumo las dos: *2x = 14* → ***x = 7***. Después: *7 + y = 10* → ***y = 3***. Verificación: *7 − 3 = 4* ✔.
4. Con *g* las generales y *d* las de descuento:
   - *g + d = 120*
   - *8.000g + 5.000d = 831.000*

   Despejo *d = 120 − g* y reemplazo: *8.000g + 5.000 · (120 − g) = 831.000* → *3.000g + 600.000 = 831.000* → *g = 77*, y *d = 43*.

   Vendió **77 generales y 43 con descuento**. Verificación: *77 · 8.000 + 43 · 5.000 = 616.000 + 215.000 = 831.000* ✔.
5. **Incompatible.** Si divido la segunda por 2, queda *2x − y = 5*. La primera dice que *2x − y* vale 3, y la segunda que vale 5: imposible a la vez. Despejando *y*, las rectas son *y = 2x − 3* e *y = 2x − 5*. Tienen la **misma pendiente** (2) y **distinta ordenada al origen** (−3 y −5), así que son **paralelas**: nunca se cortan, y por eso no hay ningún punto que esté en las dos.
