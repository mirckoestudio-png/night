# Modelos cuadráticos: la parábola, el máximo y el mínimo

- **Carreras:** LAyGD, ingreso 2027 (Unidad 1 del cuadernillo, sección 1.4). Vuelve en Cálculo I, cuando se buscan máximos y mínimos con derivadas.
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), secciones 1.4 y 1.4.1, y el ejemplo de la sección 1.5.2, consultado el 2026-12-12. Apoyo: la función cuadrática del capítulo 2 de [Antromática](https://sedici.unlp.edu.ar/handle/10915/61142) (UNLP). Ficha del cuadernillo: [`2026-12-11_cuadernillo-ingreso-2027.md`](../material/2026-12-11_cuadernillo-ingreso-2027.md).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 6 (del 15 al 21 de enero de 2027). Antes: [modelos lineales](2027-01-09_modelos-lineales.md) y [modelos exponenciales](2027-01-15_modelos-exponenciales.md).

## En palabras simples

Hay situaciones que suben y después bajan, o al revés. Por ejemplo, la ganancia según el precio: si cobrás muy barato, ganás poco; si cobrás carísimo, casi no vendés; en algún punto del medio, ganás lo máximo. Ese dibujo, con forma de montaña o de valle, es una **parábola**.

El modelo que lo describe es el **cuadrático**: ***y = ax² + bx + c***. Se llama así porque la entrada aparece **al cuadrado**.

Lo más importante de una parábola es su **vértice**: el punto más alto (máximo) o el más bajo (mínimo). En los problemas del ingreso, casi siempre la pregunta es "¿cuál es la ganancia máxima?" o "¿con qué valor se logra?", y la respuesta está en el vértice.

## Conceptos clave

- **Fórmula:** *y = ax² + bx + c*, con *a* distinta de 0. Si *a* fuera 0, no habría *x²* y sería lineal. El cuadernillo lo llama "modelo polinómico de segundo grado".
- **Hacia dónde abre:**
  - *a* positiva: abre **hacia arriba**, como un valle, y tiene un **mínimo**;
  - *a* negativa: abre **hacia abajo**, como una montaña, y tiene un **máximo**.
- ***c*:** el valor de *y* cuando *x* = 0. Es donde la parábola corta el eje vertical.
- **Vértice:** el máximo o el mínimo.
  - su *x* se calcula con ***xᵥ = −b ÷ (2a)***;
  - su *y* sale de reemplazar esa *x* en la fórmula.
- **Eje de simetría:** la recta vertical que pasa por el vértice. La parábola es igual a los dos lados, como en un espejo.
- **Raíces (o ceros):** los valores de *x* en los que *y* vale 0, donde la parábola corta el eje horizontal. Se calculan con la **fórmula resolvente**:
  ***x = (−b ± √(b² − 4ac)) ÷ (2a)***
  El "±" quiere decir que hacés la cuenta dos veces: una sumando la raíz y otra restándola.
- **Cuántas raíces tiene:** lo dice el número que queda dentro de la raíz, *b² − 4ac* (el *discriminante*):
  - positivo: dos raíces;
  - cero: una sola, que es el vértice, apoyado en el eje;
  - negativo: ninguna, porque la parábola no toca el eje horizontal.
- **Reconocerlo en una tabla:** con pasos iguales en *x*, calculá las restas de *y* (las "primeras diferencias"). Si no son iguales, no es lineal. Calculá las restas de esas restas (las "segundas diferencias"): **si son iguales, es cuadrático**.
- **Tres puntos alcanzan:** por tres puntos con *x* distintas y que no estén alineados pasa una sola parábola. Si dos puntos tienen la misma *x* y distinta *y*, no pasa ninguna (una función no puede dar dos valores para la misma *x*), y el sistema no tiene solución. Reemplazando los tres puntos en *y = ax² + bx + c* se arma un sistema de tres ecuaciones para encontrar *a*, *b* y *c*. Es una pregunta para pensar que deja el cuadernillo.

## Un ejemplo

Un emprendimiento estima su **ganancia mensual** según el precio de venta: ***G(p) = −2p² + 60p − 250***, con *G* y *p* en miles de pesos.

**1. ¿Hacia dónde abre?** *a = −2*, negativa: hacia abajo. Tiene un **máximo**, que es lo esperable para una ganancia.

**2. ¿Qué es *c* = −250?** Si el precio fuera 0, perdería 250 mil pesos: son sus costos fijos.

**3. El vértice:**
- *pᵥ = −60 ÷ (2 · (−2)) = −60 ÷ (−4) = 15*;
- *G(15) = −2 · 15² + 60 · 15 − 250 = −450 + 900 − 250 = 200*.

Cobrando **15 mil pesos**, la ganancia es la máxima posible: **200 mil pesos** por mes.

**4. Las raíces** (los precios con los que no gana ni pierde):
- discriminante: *60² − 4 · (−2) · (−250) = 3.600 − 2.000 = 1.600*, y *√1.600 = 40*;
- *p = (−60 + 40) ÷ (−4) = 5* y *p = (−60 − 40) ÷ (−4) = 25*.

Con precios entre 5 mil y 25 mil pesos, gana. Por debajo de 5 mil o por encima de 25 mil, pierde.

**5. La tabla confirma la simetría:**

| *p* | 5 | 10 | 15 | 20 | 25 |
|---|---|---|---|---|---|
| *G(p)* | 0 | 150 | 200 | 150 | 0 |

A la misma distancia del vértice (10 y 20, o 5 y 25), la ganancia es la misma.

## Con Excel y GeoGebra

**En Excel:**
1. Con la tabla, hacé el gráfico de **Dispersión**. Clic derecho en un punto → **Agregar línea de tendencia** → **Polinómica**, de **orden 2**, con la ecuación y el R² en el gráfico.
2. **Cuidado con los decimales**, que el cuadernillo muestra en dos de sus ejemplos:
   - Excel puede mostrar un término como *3E-14*, que quiere decir 3 · 10⁻¹⁴ = 0,000…03 (con 13 ceros después de la coma). Ojo: en ese ejemplo, el cuadernillo lo escribe como 0,00000000000014, que es otro número (1,4 · 10⁻¹³). Da igual para el problema, porque los dos son prácticamente 0. Es un error de redondeo de Excel: tomalo como **0**;
   - si la ecuación tiene números grandes (por ejemplo, porque *x* es el año calendario) y con pocos decimales no reproduce tus datos, pedile más decimales. Antes de usar una fórmula, **probala con un dato que ya conocés**: si no lo devuelve, faltan decimales. Mejor todavía: usá "años desde el primer dato" (0, 1, 2…), como en los exponenciales.

**En GeoGebra:**
- Escribí `G(x) = -2x^2 + 60x - 250`. Recordá que los decimales van con punto y sin punto de miles.
- `Extremo(G)` marca el vértice (15, 200) y `Raíz(G)` marca las raíces 5 y 25. El cuadernillo usa también el comando **Máximo**: acá sería `Máximo(G, 0, 30)`, que busca el punto más alto entre *x* = 0 y *x* = 30. Si algún nombre no lo reconoce, empezá a escribirlo y elegí de la lista que te sugiere.
- Con una lista de puntos `l`, `AjustePolinómico(l, 2)` ajusta una parábola.
- Si la parábola no se ve, hacé clic derecho en un lugar vacío de la Vista Gráfica y elegí **Mostrar todos los objetos**.

## Elegir bien el modelo

El cuadernillo insiste: **un R² igual a 1 no alcanza**.
- Un R² alto no alcanza: el modelo tiene que tener sentido cuando lo estirás. El caso de la demanda que se vuelve parábola está en [Oferta y demanda](2027-01-22_oferta-y-demanda.md).
- En otro ejemplo, de crecimiento de líneas de celular, la parábola describe mejor que el exponencial, porque el crecimiento no era tan explosivo.

La pregunta para elegir es siempre: **¿qué forma tiene que tener esto en la realidad?** ¿Sube siempre, baja siempre, tiene un máximo? Después mirás el R².

## Para qué te sirve

- **En el ingreso:** problemas de **máximos y mínimos** (ganancia, área, altura), ajustar parábolas a datos y elegir entre lineal, exponencial y cuadrático.
- **En la carrera:** en Cálculo I se buscan máximos y mínimos con derivadas, y el vértice es el primer caso. En estadística, una regresión puede ser cuadrática cuando los datos tienen una curva.

**Video que recomienda el cuadernillo** (no lo pude ver: solo sé lo que dice el libro): [graficar una cuadrática con el vértice y una tabla de valores](https://youtu.be/6JQw45YO3Fs).

## Preguntas de práctica

1. Para *y = x² − 6x + 5*: ¿abre hacia arriba o hacia abajo? ¿Tiene máximo o mínimo? Calculá el vértice, las raíces y el valor de *c*.
2. Mirando las diferencias, decí qué modelo es cada tabla. Las entradas son 0, 1, 2, 3 y 4.
   - Tabla A: 1, 3, 7, 13, 21.
   - Tabla B: 1, 2, 4, 8, 16.
3. En un torneo, cada equipo juega una vez contra cada uno de los otros. Con 2 equipos hay 1 partido; con 3, 3 partidos; con 4, 6; con 5, 10. Mostrá con las diferencias que es cuadrático. Verificá que la fórmula *P(n) = 0,5n² − 0,5n* da esos valores y calculá cuántos partidos hay con 20 equipos.
4. Con 40 metros de alambre se arma un corral rectangular contra una pared, así que se alambran solo tres lados: dos de ancho *x* y uno de largo *40 − 2x*. El área es *A(x) = x · (40 − 2x)*. ¿Qué ancho da el área máxima y cuánto vale esa área?
5. Explicá con tus palabras **por qué** la ganancia según el precio suele ser una parábola que abre hacia abajo. Pensá qué pasa con precios muy bajos y con precios muy altos.

---

## Respuestas

1. *a = 1*, positiva: abre **hacia arriba** y tiene un **mínimo**.
   - Vértice: *xᵥ = −(−6) ÷ (2 · 1) = 3*, y *y = 3² − 6 · 3 + 5 = −4*. El vértice es **(3; −4)**.
   - Raíces: discriminante *36 − 20 = 16*, raíz 4. *x = (6 + 4) ÷ 2 = 5* y *x = (6 − 4) ÷ 2 = 1*.
   - *c = 5*: corta el eje vertical en 5.
2. - **A: cuadrático.** Primeras diferencias: 2, 4, 6, 8 (no son iguales, así que no es lineal). Segundas diferencias: 2, 2, 2 (iguales). Su fórmula es *y = x² + x + 1*.
   - **B: exponencial.** Primeras diferencias: 1, 2, 4, 8. Segundas: 1, 2, 4. No son iguales, así que no es cuadrático. Pero cada valor es el doble del anterior.
3. Primeras diferencias: 3 − 1 = 2, 6 − 3 = 3, 10 − 6 = 4. Segundas: 1 y 1, iguales: es cuadrático. *P(2) = 2 − 1 = 1*, *P(3) = 4,5 − 1,5 = 3*, *P(4) = 8 − 2 = 6* y *P(5) = 12,5 − 2,5 = 10*: coincide. Con 20 equipos: *P(20) = 0,5 · 400 − 0,5 · 20 = 200 − 10 = 190* partidos.
4. *A(x) = −2x² + 40x*. Vértice: *xᵥ = −40 ÷ (2 · (−2)) = 10*. Con **10 metros de ancho** (y 20 de largo), el área máxima es *A(10) = 10 · 20 =* **200 m²**.
5. Con un precio muy bajo vendés mucho, pero ganás poco por cada venta o directamente perdés, porque no cubrís los costos. Con un precio muy alto ganás mucho por cada venta, pero casi nadie compra. Entre los dos extremos hay un precio que equilibra cantidad y margen, y ahí la ganancia es máxima. "Sube, llega a un máximo y baja" es justo la forma de una parábola con *a* negativa.
