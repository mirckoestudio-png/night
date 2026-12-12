# Funciones y modelos: qué es un modelo funcional

- **Carreras:** LAyGD, ingreso 2027 (Unidad 1 del cuadernillo, sección 1.1). Es la base de todo el curso de ingreso y de Cálculo I.
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), sección 1.1, consultado el 2026-12-12. Apoyo: el capítulo 2 de [Antromática](https://sedici.unlp.edu.ar/handle/10915/61142) (UNLP). Ficha del cuadernillo: [`2026-12-11_cuadernillo-ingreso-2027.md`](../material/2026-12-11_cuadernillo-ingreso-2027.md).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 5 (del 8 al 14 de enero de 2027). Es el primer tema del ingreso; el siguiente es [modelos lineales](2027-01-09_modelos-lineales.md).

## En palabras simples

Un **modelo funcional** es una regla que te dice cuánto vale una cantidad cuando conocés otra. Por ejemplo: si sabés cuántos kilos de pan comprás, la regla te dice cuánto pagás.

La cantidad que conocés o elegís es la **entrada** (variable independiente). La que resulta es la **salida** (variable dependiente), porque depende de la entrada.

Para que sea una función hay una sola condición: **a cada entrada le toca una sola salida**. Si comprás 2 kilos, pagás un precio, no dos precios distintos.

El cuadernillo aclara que su foco no está en graficar a mano: los gráficos se hacen con Excel y GeoGebra. Igual tenés que saber **leer** un gráfico, porque en las autoevaluaciones te muestran una recta y te preguntan cómo es. Lo central es usar la función para **entender una situación real y hacer pronósticos**.

## Conceptos clave

- **Función:** una regla que a cada valor de entrada le asigna **uno y solo un** valor de salida.
- **Variable independiente (entrada):** la que elegís o conocés. Muchas veces es la *x*, pero puede ser cualquier letra: *q* para cantidades, *t* para tiempo, *p* para precio.
- **Variable dependiente (salida):** la que se calcula a partir de la entrada.
- **Nombrar bien las variables:** el cuadernillo insiste mucho en esto. No alcanza con decir "valor" o "costo": hay que decir **qué** es y **en qué unidad**. Por ejemplo: "*C*: costo total de producción del mes, en pesos" y "*q*: cantidad de kilos producidos en el mes".
- **Cómo se lee *C(q)*:** "C de q". Es el costo cuando se producen *q* kilos. **No es una multiplicación.** *C(100)* es el costo de producir 100 kilos.
- **Dominio:** todos los valores de entrada con los que se puede hacer la cuenta. En *C(q) = 15q + 80.000* se puede poner cualquier número, hasta −3.
- **Dominio restringido:** la parte del dominio que tiene sentido en el problema. No se pueden producir −3 kilos, y si la fábrica hace como máximo 50.000 kilos, el dominio restringido va de 0 a 50.000.
- **Rango:** los valores de salida que toma la función para ese dominio. El cuadernillo le dice *rango*; otros libros le dicen *imagen*. Es lo mismo. Ojo: en Excel, "rango" quiere decir otra cosa: un grupo de celdas, como B2:B6.
- **Formas de mostrar una función:** con una **fórmula** (*C(q) = 15q + 80.000*), con una **tabla** de valores, con un **gráfico** o con un **diagrama de flechas**. Todas describen la misma relación. En el ingreso vas a tener que pasar de una a otra.
- **Modelo:** una versión simplificada de la realidad. Sirve para **pronosticar**: estimar qué va a pasar con valores que todavía no conocés.

### ¿Cómo me doy cuenta de si algo es una función?

- **En una tabla:** fijate si algún valor de **entrada** se repite con **salidas distintas**. Si pasa, no es función. Que dos entradas distintas den la misma salida sí está permitido.
- **En un gráfico:** imaginá una línea vertical que recorre el gráfico. Si en algún lugar corta al gráfico en dos puntos, no es función, porque esa entrada tendría dos salidas.
- **En un diagrama de flechas:** de cada elemento de la entrada tiene que salir **exactamente una** flecha.

## Un ejemplo

Una panadería vende el pan a $2.400 el kilo y le quedan 5 kilos.

**1. Las variables, bien nombradas:**
- *k*: kilos de pan que compra una persona (entrada, independiente);
- *P*: precio a pagar, en pesos (salida, dependiente).

**2. La fórmula:** *P(k) = 2.400 · k*

**3. La tabla:**

| *k* (kilos) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| *P* (pesos) | 0 | 2.400 | 4.800 | 7.200 | 9.600 | 12.000 |

**4. Dominio restringido y rango:**
- no se compran kilos negativos y quedan 5 kilos, así que el dominio va de 0 a 5;
- el rango va de $0 a $12.000.

**5. Usar el modelo:**
- *P(2,5) = 2.400 · 2,5 = 6.000*. Dos kilos y medio cuestan $6.000.
- La pregunta al revés: ¿cuántos kilos compro con $8.400? Busco *k* tal que *2.400 · k = 8.400*, o sea, *k = 8.400 ÷ 2.400 = 3,5*. Compro 3,5 kilos.

El ingreso pregunta siempre en las dos direcciones: "¿cuánto sale si…?" (das la entrada) y "¿cuánto necesito para…?" (das la salida).

## Para qué te sirve

- **Para todo el ingreso:** los modelos lineales, exponenciales y cuadráticos de las próximas semanas son tipos de función. Si esto está claro, lo que viene es aprender sus formas.
- **Para bases de datos:** la idea de "a cada entrada, una sola salida" es la misma que la **dependencia funcional** de la normalización (semana 6). En una tabla de estudiantes, a cada número de estudiante le corresponde un solo nombre.
- **Para estadística:** cuando quieras predecir una variable a partir de otra, vas a hablar de variable explicativa y variable respuesta. Es la misma idea de entrada y salida.

## Cómo lo toman en el ingreso

- En las autoevaluaciones 2026 del sitio de estudiantes (no oficial; ver [`2026-12-11_sitio-estudiantes-laygd-2026.md`](../material/2026-12-11_sitio-estudiantes-laygd-2026.md)) aparecen preguntas de verdadero o falso como "¿Este diagrama de flechas representa una función?".
- En el Trabajo Práctico 1 del cuadernillo, los problemas tienen contexto (costos, precios, valores contables) y piden nombrar las variables, dar el dominio restringido y el rango, y usar la función para pronosticar.

**Videos que recomienda el cuadernillo** (no los pude ver: solo sé lo que dice el libro de cada uno):
- [relación y función, con ejemplos](https://youtu.be/Ll7xfe3HoZE);
- [las formas de representar una función](https://youtu.be/A7OrJ8IlIeE);
- [dominio y rango](https://youtu.be/H40lcwlgPMk).

## Preguntas de práctica

1. En *C(q) = 15q + 80.000*, donde *C* es el costo total en pesos y *q* los kilos producidos: ¿cuál es la variable independiente y cuál la dependiente? ¿Cuánto vale *C(100)* y qué quiere decir?
2. ¿Cuál de estas dos tablas es una función? Justificá.
   - Tabla A: entradas 1, 2, 3, 2 → salidas 10, 20, 30, 25.
   - Tabla B: entradas 1, 2, 3, 4 → salidas 10, 10, 10, 10.
3. "Una heladera pierde valor con los años." Nombrá las dos variables con la precisión que pide el cuadernillo. ¿Por qué "el valor" solo no alcanza?
4. Un tanque de 500 litros empieza vacío y se llena con una canilla que echa 20 litros por minuto: *L(t) = 20t*, con *L* en litros y *t* en minutos. ¿Cuál es el dominio restringido y cuál el rango?
5. Explicá con tus palabras **por qué** una función no puede darle dos salidas a la misma entrada. Pensalo así: ¿qué pasaría si quisieras usarla para hacer un pronóstico?

---

## Respuestas

1. La independiente es *q* (los kilos producidos) y la dependiente es *C* (el costo total). *C(100) = 15 · 100 + 80.000 = 81.500*: producir 100 kilos cuesta $81.500 en total.
2. La **B** es función y la **A** no.
   - En la A, la entrada 2 aparece dos veces con salidas distintas (20 y 25).
   - En la B, todas las entradas dan 10. Eso está permitido: lo prohibido es que **una entrada** tenga dos salidas, no que varias entradas compartan la misma salida. Es una función constante.
3. Una forma: "*V*: valor de la heladera **en los registros contables**, en pesos" y "*t*: años transcurridos **desde la compra**". "Valor" solo no alcanza porque una heladera tiene muchos valores distintos: lo que figura en la contabilidad, lo que te pagarían si la vendés, lo que cuesta una nueva. Cada uno daría un modelo distinto.
4. El tanque se llena en *500 ÷ 20 = 25* minutos.
   - Dominio restringido: de 0 a 25 minutos. Antes de 0 no empezó, y después de 25 el tanque ya rebalsa y la fórmula deja de valer.
   - Rango: de 0 a 500 litros.
5. Una función sirve para saber **qué esperar** cuando conocés la entrada. Si una misma entrada pudiera dar dos salidas, el modelo no te diría cuál de las dos va a pasar, y el pronóstico no serviría. Por eso se exige una sola salida para cada entrada.
