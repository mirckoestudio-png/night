# Modelos exponenciales: crecer y decrecer multiplicando

- **Carreras:** LAyGD, ingreso 2027 (Unidad 1 del cuadernillo, sección 1.3). Vuelve en Cálculo I y en estadística.
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), sección 1.3, el ejemplo de la sección 1.5.2 y las respuestas del Trabajo Práctico 1, consultado el 2026-12-12. Apoyo: la función exponencial del capítulo 2 de [Antromática](https://sedici.unlp.edu.ar/handle/10915/61142) (UNLP). Ficha del cuadernillo: [`2026-12-11_cuadernillo-ingreso-2027.md`](../material/2026-12-11_cuadernillo-ingreso-2027.md).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 6 (del 15 al 21 de enero de 2027). Antes: [modelos lineales](2027-01-09_modelos-lineales.md), sobre todo su pregunta 5.

## En palabras simples

El modelo lineal **suma** siempre lo mismo en cada paso. El modelo exponencial **multiplica** siempre por lo mismo.

Si algo crece un 10 % por año, cada año se multiplica por 1,10. Al principio parece que crece poco, pero como cada vez se multiplica un número más grande, después crece cada vez más rápido.

Lo mismo pasa al revés: si algo pierde el 5 % de lo que vale **en ese momento**, cada año se multiplica por 0,95. Pierde cada vez menos pesos, y nunca llega a 0.

El cuadernillo lo presenta con el mismo problema de las maquinarias de la semana anterior, cambiando un solo detalle: el 5 % ya no es del valor de compra, sino **del valor del año anterior**. Con eso, el modelo deja de ser una recta.

## Conceptos clave

- **Fórmula:** ***y = a · bˣ***. La entrada *x* está **en el exponente**: eso es lo que lo hace exponencial.
  - ***a*** es el **valor inicial**: lo que vale *y* cuando *x* = 0;
  - ***b*** es el **factor**: por cuánto se multiplica en cada paso. Tiene que ser positivo y distinto de 1.
- **Crece o decrece:**
  - si *b* es mayor que 1, **crece** (por ejemplo, 1,10);
  - si *b* está entre 0 y 1, **decrece** (por ejemplo, 0,95).
- **Del porcentaje al factor:**
  - crece un *r* % → *b = 1 + r ÷ 100*. Crecer 3 % es multiplicar por 1,03;
  - decrece un *r* % → *b = 1 − r ÷ 100*. Perder 5 % es multiplicar por 0,95.
- **Reconocerlo en una tabla:** si la entrada avanza de a pasos iguales, dividí cada salida por la anterior. Si el resultado es **siempre el mismo**, es exponencial. Comparalo con el lineal, donde lo que se repite es la **resta**.
- **La forma con *e*:** ***y = a · eᵏˣ***. La *e* es un número fijo, más o menos 2,718. Es la forma que muestra Excel cuando ajustás una línea de tendencia exponencial.
  - si *k* es positiva, crece; si es negativa, decrece;
  - para pasar de una forma a la otra: *b = eᵏ* y *k = ln(b)*. *ln* es el **logaritmo natural**: la cuenta que deshace *eˣ* (en Excel, =LN()). En Excel, =LN(0,95) da −0,0513 y =EXP(−0,0513) da 0,95. No hace falta hacer logaritmos a mano: alcanza con saber leer las dos formas.
- **Tiempo de duplicación:** cuánto tarda en duplicarse algo que crece exponencialmente. Siempre es el mismo, empieces donde empieces. Se encuentra con una tabla, con GeoGebra o con la cuenta *ln(2) ÷ ln(b)*.
- **Nunca llega a 0:** un modelo que decrece exponencialmente se acerca a 0 pero no lo toca. Si el tiempo arranca en 0, el rango queda entre 0 (sin incluirlo) y el valor inicial. En cambio, uno lineal que decrece sí llega a 0.
- **Interés compuesto:** los intereses de cada mes se suman al capital y al mes siguiente también ganan intereses. Es exponencial: *M(n) = capital · (1 + i)ⁿ*, donde *i* es la tasa en decimal (3 % → 0,03) y *n* la cantidad de períodos. Si el interés se calcula siempre sobre el capital inicial (interés simple), es lineal.

## Un ejemplo

**Un plazo fijo que se renueva** con $100.000, al 3 % mensual. Los intereses se reinvierten cada mes.

**1. Variables:** *n*: meses desde el depósito; *M*: monto acumulado, en pesos.

**2. Modelo:** crece 3 % por mes, así que el factor es 1,03 y el valor inicial es 100.000:
***M(n) = 100.000 · 1,03ⁿ***

**3. Tabla, comparada con el interés simple** (siempre $3.000 por mes):

| Meses | 0 | 1 | 2 | 3 | 4 | 12 |
|---|---|---|---|---|---|---|
| Compuesto (exponencial) | 100.000 | 103.000 | 106.090 | 109.272,70 | 112.550,88 | 142.576,09 |
| Simple (lineal) | 100.000 | 103.000 | 106.000 | 109.000 | 112.000 | 136.000 |

Al principio casi no se diferencian. A los 12 meses, el compuesto ya ganó $6.576,09 más.

**4. ¿Cuándo se duplica?** Busco *n* tal que *1,03ⁿ = 2*: *n = ln(2) ÷ ln(1,03) ≈ 23,4*. Sin logaritmos: en Excel, *M(23)* ≈ 197.359 y *M(24)* ≈ 203.279. **Se duplica entre el mes 23 y el 24.**

**Otro caso: un modelo que decrece.** En el cuerpo hay 400 mg de un medicamento y cada hora se elimina el 20 % de lo que queda.
- Factor: 1 − 0,20 = 0,8. Modelo: ***C(t) = 400 · 0,8ᵗ***, con *C* en mg y *t* en horas.
- Tabla: 400 → 320 → 256 → 204,8 → 163,84… Cada valor dividido por el anterior da 0,8, así que es exponencial.
- ¿Cuándo baja de 100 mg? *C(6)* ≈ 104,86 y *C(7)* ≈ 83,89, así que entre la hora 6 y la 7 (con logaritmos, a las 6,2 horas, unos 6 h 13 min).
- ¿Llega a 0? No. Cada hora queda el 80 % de lo anterior, que siempre es algo.

## Con Excel y GeoGebra

**En Excel**, con el medicamento:
1. En A1 escribí "Horas" y en B1 "Medicamento (mg)". En A2:A12 poné 0, 1, 2… 10. En B2 escribí 400.
2. En B3: =B2\*0,8 (el 80 % de lo anterior) y arrastrá hasta B12. El cuadernillo muestra otra forma que da lo mismo: =B2-0,2\*B2 (a lo anterior, le resto su 20 %). También podés calcular cada fila directo con =400\*0,8^A2.
3. Seleccioná A2:B12 → **Insertar → Dispersión**. Clic derecho en un punto → **Agregar línea de tendencia** → **Exponencial**, con la ecuación y el R² en el gráfico. Te muestra *y = 400e^(−0,223x)* y *R² = 1*: *k* = −0,223 es el ln de 0,8. Si la ecuación sale con pocos decimales, hacé clic derecho sobre ella y pedí más en el formato de número.
4. Para pronosticar sin gráfico: =CRECIMIENTO(B2:B12;A2:A12;15) da lo que queda a las 15 horas (unos 14,07 mg).

**Una trampa que marca el cuadernillo:** si la entrada es el año calendario (2015, 2016…), Excel calcula el valor inicial "del año 0", hace más de 2.000 años. Ese número queda tan raro que Excel lo puede mostrar redondeado como 0, y la fórmula no sirve. **Usá "años desde el primer dato"** (0, 1, 2…) y el valor inicial tiene sentido.

**En GeoGebra:**
- `f(x) = 100000 * 1.03^x` dibuja el plazo fijo. En GeoGebra los decimales van con **punto**.
- Para la duplicación: `g(x) = 200000` y después `Interseca(f, g)`. El punto que aparece tiene *x* ≈ 23,45. Si no lo ves, está fuera de la pantalla: clic derecho en el gráfico → **Mostrar todos los objetos**, o escribí `Interseca(f, g, 0, 50)`, que lo busca entre *x* = 0 y *x* = 50.
- Con una lista de puntos, por ejemplo `l = {(0, 400), (1, 320), (2, 256), (3, 204.8)}` (los datos del medicamento): `AjusteExp(l)` ajusta un modelo exponencial. Si no lo reconoce, escribí "Ajuste" y elegí de la lista que te sugiere.

**Elegir el modelo:** con los mismos datos, Excel te deja probar lineal, exponencial y otros, y cada uno con su R². El cuadernillo insiste en que no gana el de R² más alto sin pensar, sino el que tiene sentido para el problema. Un valor contable que baja de a un porcentaje del valor anterior es exponencial, aunque una recta también tenga buen R² en pocos años.

## Para qué te sirve

- **En el ingreso:** problemas de depreciación sobre el valor anterior, población, bacterias que se duplican e interés compuesto. Y saber elegir entre lineal y exponencial mirando la tabla.
- **En la vida en Argentina:** la inflación es exponencial. Un 3 % mensual **no** es 36 % anual: es *1,03¹² ≈ 1,426*, o sea, **42,6 % anual**.
- **En la carrera:** muchos datos crecen así (usuarios, ventas, contagios). En estadística vas a ver que, si tomás logaritmos, un modelo exponencial se convierte en una recta, y se puede ajustar con regresión lineal.

**Video que recomienda el cuadernillo** (no lo pude ver: solo sé lo que dice el libro): [conceptos básicos de la función exponencial y problemas](https://youtu.be/_8z0_se3IB0).

## Preguntas de práctica

1. Para cada modelo, decí el valor inicial, si crece o decrece, y en qué porcentaje por paso:
   - a) *y = 500 · 1,2ˣ*
   - b) *y = 80 · 0,75ˣ*
2. ¿Qué tipo de modelo es cada tabla (lineal, exponencial o ninguno)? Las entradas son 0, 1, 2 y 3.
   - Tabla A: 3, 6, 12, 24.
   - Tabla B: 5, 8, 11, 14.
   - Tabla C: 1.000, 900, 810, 729.
3. Una ciudad tiene 50.000 habitantes y crece un 2 % por año. Escribí el modelo y estimá la población dentro de 10 años.
4. Un auto se compró en 20 millones de pesos y cada año pierde el 10 % del valor del año anterior. Trabajá en millones de pesos.
   - a) Escribí el modelo y calculá cuánto vale a los 3 años.
   - b) ¿En qué año vale por primera vez menos de la mitad de lo que costó?
   - c) Según el modelo, ¿llega a valer $0?
5. Explicá con tus palabras **por qué**, al ajustar una línea de tendencia exponencial en Excel, conviene usar "años desde 2020" (0, 1, 2…) y no los años calendario (2020, 2021…).

---

## Respuestas

1. a) Valor inicial 500. Como 1,2 es mayor que 1, **crece**, un **20 %** por paso.
   b) Valor inicial 80. Como 0,75 está entre 0 y 1, **decrece**, un **25 %** por paso (1 − 0,75 = 0,25).
2. - **A: exponencial.** Cada valor es el doble del anterior (6 ÷ 3 = 12 ÷ 6 = 24 ÷ 12 = 2): *y = 3 · 2ˣ*.
   - **B: lineal.** Suma siempre 3: *y = 3x + 5*.
   - **C: exponencial** que decrece. Cada valor es 0,9 veces el anterior (900 ÷ 1.000 = 810 ÷ 900 = 729 ÷ 810 = 0,9): pierde el 10 % por paso, *y = 1.000 · 0,9ˣ*. Ojo: las restas dan 100, 90 y 81, que no son iguales, así que no es lineal.
3. ***P(t) = 50.000 · 1,02ᵗ***, con *t* en años. *P(10) = 50.000 · 1,02¹⁰ ≈ 60.950* habitantes.
4. a) ***V(t) = 20 · 0,9ᵗ***, con *V* en millones de pesos. *V(3) = 20 · 0,729 = 14,58*: a los 3 años vale **14,58 millones**.
   b) La mitad es 10 millones. *V(6)* ≈ 10,63 millones, todavía más de la mitad, y *V(7)* ≈ 9,57 millones, menos. Vale menos de la mitad **por primera vez a los 7 años**. Con logaritmos: *ln(0,5) ÷ ln(0,9) ≈ 6,58* años.
   c) **No.** Cada año conserva el 90 % de lo que valía, y el 90 % de algo positivo nunca es 0. Se acerca cada vez más, pero no llega.
5. El valor inicial *a* es lo que el modelo dice para *x* = 0. Si *x* es el año calendario, *x* = 0 es el año 0, más de 2.000 años antes de los datos. Para llegar a los valores de 2020 multiplicando el factor más de 2.000 veces, *a* tiene que ser un número rarísimo: muchísimo más chico o más grande que los datos. Excel lo redondea, a veces a 0, y la fórmula queda inservible. Con "años desde 2020", *x* = 0 es el primer dato, y *a* es simplemente el valor de 2020, que se entiende y se puede controlar.
