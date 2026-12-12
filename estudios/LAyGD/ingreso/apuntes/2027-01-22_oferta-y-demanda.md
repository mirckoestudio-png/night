# Oferta, demanda, ingreso y utilidad: los modelos aplicados

- **Carreras:** LAyGD, ingreso 2027 (Unidad 1 del cuadernillo, sección 1.5, y un problema resuelto de la Unidad 2). Es donde se juntan los tres modelos de la unidad.
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), sección 1.5.1 y el problema de utilidad máxima de la sección 2.5, consultado el 2026-12-12. Ficha del cuadernillo: [`2026-12-11_cuadernillo-ingreso-2027.md`](../material/2026-12-11_cuadernillo-ingreso-2027.md).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 7 (del 22 al 28 de enero de 2027). Antes: los modelos [lineales](2027-01-09_modelos-lineales.md), [exponenciales](2027-01-15_modelos-exponenciales.md) y [cuadráticos](2027-01-17_modelos-cuadraticos.md).

## En palabras simples

Este tema no trae un modelo nuevo: usa los tres que ya viste para contestar preguntas de un negocio.

- La **demanda** dice cuánto quieren **comprar** las personas a cada precio. Cuanto más caro, menos compran: **baja**.
- La **oferta** dice cuánto quieren **vender** quienes producen, a cada precio. Cuanto más caro, más quieren vender: **sube**.
- Con la demanda y los costos se arman el **ingreso** (lo que entra por ventas) y la **utilidad** (lo que queda después de pagar los costos).

La pregunta típica del ingreso es: **¿cuánto conviene producir para ganar lo máximo?** Y la respuesta sale de juntar una recta (la demanda), otra recta (el costo) y una parábola (la utilidad).

## Conceptos clave

- **Cómo se dibujan:** en economía se pone el **precio en el eje vertical** y la **cantidad en el horizontal**. Por eso, en el cuadernillo, la demanda se escribe con el precio en función de la cantidad: ***p = f(q)***. La entrada es *q* y la salida es *p*. Es al revés de lo que esperarías: prestale atención. Y ojo, algún problema del TP lo pide al revés (la cantidad en función del precio): leé siempre qué variable es la entrada.
- **Demanda:** función que baja. Si es lineal, tiene pendiente **negativa**.
- **Oferta:** función que sube. Si es lineal, tiene pendiente **positiva**.
- **Punto de equilibrio:** donde la oferta y la demanda se cruzan, o sea, el precio en el que se quiere vender exactamente lo que se quiere comprar. Se encuentra igualando las dos fórmulas o con `Interseca` en GeoGebra. Este nombre no aparece en el cuadernillo 2027, pero es la idea de base del tema, y la técnica (buscar dónde se cruzan dos funciones) sí la usa.
- **Costo total:** *C(q) = costo por unidad · q + costo fijo*. Es lineal, como en la semana 5.
- **Ingreso por ventas:** ***I = p · q***, precio por cantidad. Si la demanda es lineal, al reemplazar *p* aparece un *q²*: **el ingreso es una parábola**.
- **Utilidad (ganancia):** ***U = I − C***, ingreso menos costo. También es una parábola que abre hacia abajo. Su vértice da **la cantidad que conviene producir** y la utilidad máxima.
- **Restricción de presupuesto:** si hay un tope de plata para producir, se plantea *C(q) ≤ presupuesto*. Es una **inecuación** (Unidad 2). Que **se pueda** producir más no quiere decir que **convenga**: lo que conviene lo dice el vértice de la utilidad.
- **Elegir el modelo de demanda:** puede ser lineal, exponencial u otro. Se elige el que tiene sentido (que baje siempre) y después se mira el R². El cuadernillo muestra un caso en el que una parábola pasa justo por los datos, pero al estirarla empieza a subir. Como una demanda no puede subir, eligen un modelo exponencial.

## Un ejemplo

Un taller de artesanías sabe que:
- a **$2.000** por unidad le compran **20** unidades por mes, y a **$1.600** le compran **30**;
- hacer 20 unidades le cuesta **$30.000** en total, y hacer 30, **$34.000**.

Suponemos que la demanda y el costo son lineales.

**1. La demanda** (precio en función de la cantidad), con los puntos (20; 2.000) y (30; 1.600):
- pendiente: *(1.600 − 2.000) ÷ (30 − 20) = −40*. Cada unidad más que quiera vender, el precio tiene que bajar $40;
- *2.000 = −40 · 20 + b* → *b = 2.800*;
- ***p = −40q + 2.800***.

**2. El costo total,** con (20; 30.000) y (30; 34.000):
- pendiente: *(34.000 − 30.000) ÷ (30 − 20) = 400*. Cada unidad cuesta $400;
- *30.000 = 400 · 20 + b* → *b = 22.000*, el costo fijo;
- ***C = 400q + 22.000***.

**3. El ingreso:** *I = p · q = (−40q + 2.800) · q =* ***−40q² + 2.800q***.

**4. La utilidad:** *U = I − C = −40q² + 2.800q − 400q − 22.000 =* ***−40q² + 2.400q − 22.000***.

**5. ¿Cuánto conviene producir?** El vértice: *qᵥ = −2.400 ÷ (2 · (−40)) = 30*.
- *U(30) = −40 · 900 + 2.400 · 30 − 22.000 = −36.000 + 72.000 − 22.000 = 14.000*;
- el precio para vender 30 es *p(30) = −40 · 30 + 2.800 = 1.600*.

Conviene hacer **30 unidades** y venderlas a **$1.600**. La utilidad máxima es **$14.000** por mes.

**6. Con un presupuesto de $40.000:** *400q + 22.000 ≤ 40.000* → *400q ≤ 18.000* → *q ≤ 45*. **Puede** hacer hasta 45, pero **no le conviene**: *U(45) = 5.000*, mucho menos que 14.000, porque para vender 45 tiene que bajar demasiado el precio.

**7. El equilibrio,** si además sabemos que la oferta del mercado es *p = 20q + 1.300*: igualo *−40q + 2.800 = 20q + 1.300* → *1.500 = 60q* → *q = 25*, y *p = 20 · 25 + 1.300 = 1.800*. El mercado se equilibra en 25 unidades a $1.800. Fijate que **no es** la cantidad que más le conviene al taller (30): el equilibrio y la utilidad máxima responden preguntas distintas.

## Con GeoGebra

El cuadernillo usa GeoGebra para la demanda y para el máximo de la utilidad. El equilibrio con `Interseca` no está en el cuadernillo, pero sale igual:
- **La demanda con dos puntos:** `l = {(20, 2000), (30, 1600)}` y `AjusteLineal(l)`. Ojo con el orden: primero la cantidad y después el precio.
- **La utilidad:** `U(x) = -40x^2 + 2400x - 22000` y `Máximo(U, 0, 60)` marca el punto más alto entre 0 y 60 unidades: (30, 14000).
- **El equilibrio:** `d(x) = -40x + 2800`, `o(x) = 20x + 1300` y `Interseca(d, o)` da (25, 1800).

## Para qué te sirve

- **En el ingreso:** junta todo lo de la unidad 1 en un solo problema, y además usa ecuaciones, sistemas e inecuaciones de la unidad 2. Sirve para el "problema a desarrollar", que se resuelve por escrito. En 2026 fue un pronóstico con datos año por año, según una resolución que compartieron estudiantes (no es oficial). Estimar con datos en el tiempo (la sección 1.5.2) está en [exponenciales](2027-01-15_modelos-exponenciales.md) y [cuadráticos](2027-01-17_modelos-cuadraticos.md).
- **En la carrera:** analizar precios y ventas es un trabajo típico de quien analiza datos. Las preguntas "¿cuánto cambia la venta si subo el precio?" y "¿qué precio maximiza la ganancia?" vuelven en cualquier empresa.

**Lectura que recomienda el cuadernillo:** [Oferta y demanda, en Wikipedia](https://es.wikipedia.org/wiki/Oferta_y_demanda).

## Preguntas de práctica

1. ¿Cuál de estas funciones puede ser una demanda y cuál una oferta? ¿Por qué?
   - a) *p = −5q + 300*
   - b) *p = 2q + 50*
2. A $500 por unidad se venden 100 unidades, y a $400 se venden 150. Suponiendo que es lineal, escribí la demanda *p* en función de *q*. ¿A qué precio se venderían 200 unidades? ¿Cuántas se venderían a $600?
3. Con la demanda de la pregunta 2 y una oferta *p = 3q + 200*, encontrá el punto de equilibrio.
4. Con la misma demanda y un costo total *C = 100q + 20.000*, escribí el ingreso y la utilidad. ¿Cuántas unidades conviene producir, a qué precio y cuál es la utilidad máxima?
5. Explicá con tus palabras **por qué** el ingreso *I = p · q* termina siendo una parábola si la demanda es una recta. ¿Qué pasa con el ingreso si querés vender cada vez más?

---

## Respuestas

1. a) Es una **demanda**: tiene pendiente negativa (−5), así que, cuanto más cantidad, menor precio.
   b) Es una **oferta**: tiene pendiente positiva (2), así que, cuanto más cantidad, mayor precio.
2. Puntos (100; 500) y (150; 400). Pendiente: *(400 − 500) ÷ (150 − 100) = −2*. *500 = −2 · 100 + b* → *b = 700*. ***p = −2q + 700***.
   - Para 200 unidades: *p = −400 + 700 = 300*. A **$300**.
   - A $600: *600 = −2q + 700* → *q = 50*. Se venden **50 unidades**.
3. *−2q + 700 = 3q + 200* → *500 = 5q* → *q = 100*, y *p = 3 · 100 + 200 = 500*. El equilibrio es **100 unidades a $500**. Las dos fórmulas dan 500, así que está bien.
4. - *I = (−2q + 700) · q = −2q² + 700q*.
   - *U = −2q² + 700q − 100q − 20.000 = −2q² + 600q − 20.000*.
   - Vértice: *q = −600 ÷ (2 · (−2)) = 150*. Precio: *p = −2 · 150 + 700 = 400*. Utilidad: *U(150) = −45.000 + 90.000 − 20.000 = 25.000*.

   Conviene producir **150 unidades** y venderlas a **$400**, con una utilidad máxima de **$25.000**.
5. Para vender más unidades hay que bajar el precio. El ingreso es "cantidad por precio": al principio, vender más compensa la baja del precio y el ingreso sube. Pero llega un punto en que el precio bajó tanto que, aunque vendas más, entra menos plata, y el ingreso empieza a bajar. En la cuenta se ve porque multiplicar *q* por *(−2q + 700)* da *−2q²*: aparece un *q²* con signo negativo, y eso es una parábola que abre hacia abajo.
