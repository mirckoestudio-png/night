# Modelos lineales: la recta, la pendiente y los pronósticos

- **Carreras:** LAyGD, ingreso 2027 (Unidad 1 del cuadernillo, sección 1.2). Vuelve en Cálculo I y en las materias de estadística, como regresión lineal.
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), sección 1.2 y Trabajo Práctico 1, consultado el 2026-12-12. Apoyo: la función lineal del capítulo 2 de [Antromática](https://sedici.unlp.edu.ar/handle/10915/61142) (UNLP). Ficha del cuadernillo: [`2026-12-11_cuadernillo-ingreso-2027.md`](../material/2026-12-11_cuadernillo-ingreso-2027.md).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 5 (del 8 al 14 de enero de 2027). Antes: [funciones y modelos](2027-01-08_funciones-y-modelos.md). Para la parte de Excel: [fórmulas y tablas](../../../comun/apuntes/2026-12-14_excel-formulas-y-tablas.md).

## En palabras simples

Un **modelo lineal** es el que cambia **siempre lo mismo** por cada paso. Si por cada kilo más de pan pagás $2.400 más, eso es lineal: el kilo 1 y el kilo 30 suman lo mismo.

Su fórmula es **y = ax + b**, y su gráfico es una **recta**.
- La ***a*** es la **pendiente**: cuánto cambia *y* cada vez que *x* aumenta 1. Es la "velocidad" del modelo.
- La ***b*** es la **ordenada al origen**: cuánto vale *y* cuando *x* es 0. Es el punto de partida, lo fijo.

Con un modelo lineal podés hacer **pronósticos**: si sabés cómo cambia algo, podés estimar cuánto va a valer más adelante.

## Conceptos clave

- **Fórmula:** *y = ax + b*. La *x* es la entrada y la *y* la salida. *a* y *b* son números fijos (constantes).
- **Pendiente (*a*) o tasa de variación:** cuánto cambia la salida por cada unidad de la entrada. Tiene unidades: "pesos **por** kilo", "litros **por** minuto".
  - positiva: la recta **sube** (la salida crece);
  - negativa: la recta **baja** (la salida decrece);
  - cero: la recta es **horizontal** (la salida no cambia).
- **Ordenada al origen (*b*):** el valor de la salida cuando la entrada vale 0. En el gráfico, es donde la recta corta el eje vertical.
- **Reconocer un modelo lineal en una tabla:** si la entrada avanza de a pasos iguales y la salida cambia **siempre la misma cantidad**, es lineal.
- **Pendiente con dos puntos:** si conocés dos puntos (x₁; y₁) y (x₂; y₂):
  **a = (y₂ − y₁) ÷ (x₂ − x₁)**. "Cuánto cambió la salida, dividido cuánto cambió la entrada". Después, *b* sale de reemplazar uno de los puntos en *y = ax + b*.
- **Costo fijo y costo variable:** *costo total = costo por unidad · cantidad + costo fijo*. El costo por unidad es la pendiente y el costo fijo es la ordenada al origen.
- **Depreciación lineal:** cuando algo pierde **un porcentaje del valor de compra** por año, pierde siempre la misma cantidad de pesos, así que es lineal. Ojo: perder un porcentaje del **valor que tiene en ese momento** ya no es lineal (es exponencial, el tema de la semana 6).
- **Pronóstico:**
  - **interpolar** es estimar entre los datos que tenés;
  - **extrapolar** es estimar más allá de los datos. Es más arriesgado, porque nadie asegura que la tendencia siga igual.
- **Coeficiente de determinación (R²):** Excel lo muestra al ajustar una recta. Va de 0 a 1: cuanto más cerca de 1, más cerca de la recta están los puntos. Pero el cuadernillo advierte que **un R² alto no alcanza**: el modelo también tiene que tener sentido en el problema. Por ejemplo, una demanda tiene que bajar cuando sube el precio.

## Un ejemplo

**Un emprendimiento de alfajores** paga $120.000 por mes de alquiler y luz, y cada alfajor le cuesta $350 de ingredientes. Puede hacer como máximo 2.000 alfajores por mes.

**1. Variables:**
- *q*: cantidad de alfajores hechos en el mes (entrada);
- *C*: costo total del mes, en pesos (salida).

**2. Modelo:** *C(q) = 350q + 120.000*
- pendiente 350: cada alfajor más suma $350 al costo;
- ordenada 120.000: aunque no haga ningún alfajor, el mes cuesta $120.000.

**3. Pronóstico:** *C(1.000) = 350 · 1.000 + 120.000 = 470.000*. Hacer 1.000 alfajores cuesta $470.000.

**4. La pregunta al revés:** con un presupuesto de $400.000, ¿cuántos alfajores puede hacer?
*350q + 120.000 = 400.000* → *350q = 280.000* → *q = 800* alfajores.

**5. Dominio restringido y rango:** el dominio va de 0 a 2.000 alfajores y el rango, de $120.000 a *C(2.000) = 820.000*.

**Otro caso: dos puntos.** Un celular tiene 80 % de batería a las 14 h y 50 % a las 16 h, y se gasta parejo. Tomo *t* = horas desde las 14 h y *B* = porcentaje de batería.
- Puntos: (0; 80) y (2; 50).
- Pendiente: *a = (50 − 80) ÷ (2 − 0) = −15*. Pierde 15 puntos de batería por hora.
- Ordenada: a las 14 h (*t = 0*) tiene 80, así que *b = 80*.
- Modelo: *B(t) = −15t + 80*.
- ¿Cuándo se apaga? *−15t + 80 = 0* → *t = 80 ÷ 15 ≈ 5,33* horas, o sea, 5 h 20 min después de las 14 h: **a las 19:20**. Es una extrapolación: vale si sigue usándolo igual.

## Con Excel y GeoGebra

El cuadernillo trabaja así, y el ingreso también. Ejemplo: un envío cuesta según la distancia.

| | A | B |
|---|---|---|
| 1 | Distancia (km) | Precio del envío ($) |
| 2 | 5 | 3000 |
| 3 | 10 | 4000 |
| 4 | 15 | 5000 |
| 5 | 20 | 6000 |
| 6 | 25 | 7000 |

**En Excel:**
1. Mirá la tabla: cada 5 km, el precio sube $1.000. Es lineal.
2. Seleccioná A2:B6, sin los encabezados. Andá a **Insertar → Gráficos → Dispersión**.
3. Hacé clic derecho sobre un punto → **Agregar línea de tendencia** → **Lineal**, y tildá **Presentar ecuación en el gráfico** y **Presentar el valor R cuadrado**. Te muestra *y = 200x + 2000* y *R² = 1*: los puntos están exactamente sobre la recta. En el mismo cuadro, la opción **Hacia delante** (en la parte de Pronóstico o Extrapolar, según la versión) estira la recta hacia valores de *x* más grandes: si ponés 15, llega hasta 40 km.
4. Lo mismo, con funciones:
   - =PENDIENTE(B2:B6;A2:A6) da 200;
   - =INTERSECCION.EJE(B2:B6;A2:A6) da 2000;
   - =PRONOSTICO.LINEAL(40;B2:B6;A2:A6) da 10000: un envío a 40 km costaría $10.000. En versiones viejas de Excel se llama =PRONOSTICO.

   En las tres, de las dos columnas va primero la de las **salidas** (*y*) y después la de las **entradas** (*x*). PRONOSTICO.LINEAL lleva antes de las columnas el valor de *x* que querés pronosticar (el 40).

**A mano**, con los puntos (5; 3.000) y (25; 7.000): *a = (7.000 − 3.000) ÷ (25 − 5) = 200*. Reemplazo el punto (5; 3.000) en *y = 200x + b*: *3.000 = 200 · 5 + b*, así que *b = 2.000*. La recta es *y = 200x + 2.000*.

**En GeoGebra** (el cuadernillo recomienda bajar GeoGebra Clásico 5):
- Ojo con la escritura: en GeoGebra las coordenadas se separan con **coma** y los decimales van con **punto**, por ejemplo (2.5, 6000). No escribas el punto de los miles: para GeoGebra, 3.000 es tres.
- En la barra de Entrada escribí `A = (5, 3000)` y `B = (25, 7000)`, y después `Recta(A, B)`. Te da la recta que pasa por los dos puntos. Si la ecuación aparece en otra forma, con clic derecho podés elegir la forma *y = ax + b*.
- Con muchos puntos: `l = {(5, 3000), (10, 4000), (15, 5000), (20, 6000), (25, 7000)}` y después `AjusteLineal(l)`.
- Como *x* va de 5 a 25 e *y* de 3.000 a 7.000, con el zoom común los puntos no se ven bien. Hacé clic derecho en un lugar vacío de la Vista Gráfica y elegí **Mostrar todos los objetos** (o una opción parecida, según la versión): acomoda los ejes para que entren todos.

**Recordá:** el modelo dibuja una línea continua, como si la entrada pudiera tomar cualquier valor. Si la entrada son unidades enteras (alfajores, personas), redondeá con criterio: si con tu presupuesto la cuenta da 800,6 alfajores, hacés 800, porque el que sigue no te alcanza.

## Para qué te sirve

- **En el ingreso:** es el modelo de varios problemas del Trabajo Práctico 1 (costos, depreciación y demanda), y es la base de oferta y demanda (semana 7).
- **En la carrera:** ajustar una recta a datos es la **regresión lineal**, el primer modelo de predicción que se ve en estadística. La línea de tendencia de Excel ya es una regresión.
- **En datos:** la pendiente es lo que buscás cuando preguntás "¿cuánto cambia esto por cada…?" (ventas por mes, gasto por persona).

**Videos que recomienda el cuadernillo** (no los pude ver: solo sé lo que dice el libro):
- [graficar una función lineal con una tabla de valores](https://youtu.be/AoZpzAoC1Qg);
- [gráficos en Excel](https://youtu.be/BER2KhixV0Y);
- [un problema resuelto con GeoGebra](https://www.youtube.com/watch?v=S-5q5ciVd_w);
- [descarga de GeoGebra](https://www.geogebra.org/download?lang=es).

## Preguntas de práctica

1. En *y = −3x + 12*: ¿cuánto valen la pendiente y la ordenada al origen? ¿La recta sube o baja? ¿Cuánto vale *y* cuando *x = 4*?
2. ¿Cuál de estas tablas es lineal? Para la que lo sea, escribí la fórmula.
   - Tabla A: *x* = 0, 1, 2, 3 → *y* = 7, 10, 13, 16.
   - Tabla B: *x* = 0, 1, 2, 3 → *y* = 2, 4, 8, 16.
3. Un gimnasio cobra $15.000 de inscripción y $9.000 por mes. Escribí el costo total *C* en función de los meses *m*. ¿Cuánto se paga por 6 meses? Con $100.000, ¿cuántos meses completos podés pagar, incluida la inscripción?
4. Una heladera se compró en $800.000. A los 4 años, en los registros contables, valía $640.000, y pierde siempre lo mismo por año.
   - a) Escribí el modelo *V(t)*.
   - b) ¿Qué porcentaje del valor de compra pierde por año?
   - c) ¿Cuándo vale el 25 % de lo que costó?
   - d) ¿Cuándo vale 0? ¿Tiene sentido la pregunta?
5. Explicá con tus palabras **por qué** perder el 5 % del valor de compra cada año da un modelo lineal, pero perder el 5 % del valor que tiene en ese momento no. Probalo con algo que se compró en $10.000.

---

## Respuestas

1. La pendiente es −3 y la ordenada al origen es 12. Como la pendiente es negativa, la recta baja. Para *x = 4*: *y = −3 · 4 + 12 = 0*. En *x = 4* la recta corta el eje horizontal.
2. La **A** es lineal: cada vez que *x* sube 1, *y* sube 3. La pendiente es 3 y, para *x = 0*, *y* vale 7: ***y = 3x + 7***.
   La **B** no es lineal: *y* sube 2, después 4, después 8. No cambia siempre lo mismo, sino que **se duplica** (eso es exponencial, la semana que viene).
3. ***C(m) = 9.000m + 15.000***.
   - Por 6 meses: *9.000 · 6 + 15.000 = 69.000*. Son $69.000.
   - Con $100.000: *9.000m + 15.000 = 100.000* → *m = 85.000 ÷ 9.000 ≈ 9,44*. Alcanza para **9 meses completos**. El décimo no se puede pagar entero, por eso se redondea para abajo.
4. a) La pendiente es *(640.000 − 800.000) ÷ (4 − 0) = −40.000*: pierde $40.000 por año. Al comprarla (*t = 0*) valía 800.000. ***V(t) = −40.000t + 800.000***.
   b) *40.000 ÷ 800.000 = 0,05*, o sea, el **5 %** del valor de compra por año.
   c) El 25 % de 800.000 es 200.000. *−40.000t + 800.000 = 200.000* → *t = 600.000 ÷ 40.000 = 15*. A los **15 años**.
   d) *−40.000t + 800.000 = 0* → ***t = 20*** años. Para la contabilidad tiene sentido: es cuando termina de "amortizarse", o sea, cuando en los registros contables ya no vale nada. En la vida real, una heladera de 20 años no vale exactamente $0 si todavía anda: el modelo es una simplificación.
5. El 5 % del valor de compra es **siempre la misma cantidad**: 500 pesos por año. El valor baja de a 500 (10.000, 9.500, 9.000, 8.500), con pendiente fija de −500: es lineal.
   El 5 % del valor **actual** se calcula sobre un número cada vez más chico: el primer año pierde 500, el segundo 475 y el tercero 451,25 (10.000, 9.500, 9.025, 8.573,75). Como lo que pierde no es siempre igual, no es una recta: es un modelo **exponencial**.
