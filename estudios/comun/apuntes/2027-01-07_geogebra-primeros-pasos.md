# GeoGebra: primeros pasos

- **Carreras:** LAyGD, ingreso 2027: el cuadernillo usa GeoGebra en todas las unidades. Sirve también para Cálculo I e Introducción al Álgebra, y para cualquier matemática con gráficos.
- **Fuente:** elaboración propia para Night (2026-12-12). La recomendación de versión sale del cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), sección 1.2, consultado el 2026-12-12. Descarga oficial: [geogebra.org/download](https://www.geogebra.org/download?lang=es).
- **Fecha:** 2026-12-12
- **Días del plan:** semana 4 (7 de enero de 2027), justo antes de empezar el cuadernillo. Después lo vas a usar en todos los apuntes de la LAyGD, desde [Funciones y modelos](../../LAyGD/ingreso/apuntes/2027-01-08_funciones-y-modelos.md).

## En palabras simples

GeoGebra es una calculadora que dibuja. Le escribís una función y te muestra su gráfico; le pedís dónde se cortan dos gráficos y te marca el punto; le das una ecuación y te dice la solución.

El cuadernillo recomienda bajar **GeoGebra Clásico 5**, porque el 6 está pensado más para presentar contenido en la web. Si no podés instalarlo, el Clásico también se usa en el navegador.

Lo más importante de hoy no es aprender todos los comandos, sino perderle el miedo: escribir, mirar el gráfico, equivocarte y volver a escribir.

## Conceptos clave

- **Las partes de la pantalla:**
  - **Entrada** (abajo): donde escribís;
  - **Vista Algebraica** (a la izquierda): la lista de todo lo que creaste, con su nombre;
  - **Vista Gráfica** (a la derecha): el dibujo.
- **Más vistas, en el menú Vista:** **Cálculo Simbólico (CAS)**, para resolver ecuaciones como en un papel, y **Hoja de Cálculo**, para cargar datos como en Excel.
- **Cómo se escribe:**
  - los decimales van con **punto**: 2.5;
  - las coordenadas y los datos de un comando se separan con **coma**: (2.5, 6000);
  - sin punto de miles: 6000, no 6.000;
  - la potencia es **^**: x^2;
  - el producto es * o un espacio: 3*x o 3x.

  Es al revés que Excel en español, que usa coma decimal y punto y coma (;) entre los datos.
- **Nombres:** todo lo que creás tiene nombre. `A = (1, 2)` crea el punto A, y `f(x) = 2x + 1` crea la función f. Después usás esos nombres en los comandos.
- **Comandos que vas a usar en el cuadernillo:**
  - `Interseca(f, g)`: dónde se cortan dos gráficos;
  - `Raíz(f)`: dónde f corta el eje *x*;
  - `Extremo(f)`: el máximo o el mínimo de una parábola;
  - `Recta(A, B)`: la recta por dos puntos;
  - `AjusteLineal(l)` y `AjusteExp(l)`: el modelo que mejor ajusta una lista de puntos;
  - `Resuelve(…)`: resuelve una ecuación (en la vista CAS).
- **Si no encontrás un comando:** empezá a escribirlo en la Entrada y GeoGebra te sugiere los nombres. Elegí de esa lista.
- **Si no ves algo:** clic derecho en un lugar vacío del gráfico → **Mostrar todos los objetos**, o usá la rueda del mouse para alejarte.

## Un ejemplo

Dos remises: A cobra $1.000 de bajada más $500 por km, y B cobra $3.000 más $300 por km. ¿Desde cuántos km conviene B?

1. En la Entrada: `a(x) = 1000 + 500x` y `b(x) = 3000 + 300x`. Aparecen dos rectas.
2. Si no ves el cruce, clic derecho → Mostrar todos los objetos.
3. `Interseca(a, b)` → aparece el punto **(10, 6000)**: a los 10 km los dos cobran $6.000.
4. A la derecha del cruce, la recta de B queda más abajo: **desde los 10 km conviene B**.
5. Comprobalo en la vista CAS: `Resuelve(1000 + 500x = 3000 + 300x)` da **{x = 10}**.

Y una lista de puntos: `l = {(0, 1), (1, 3), (2, 5)}` y después `AjusteLineal(l)` da **y = 2x + 1**. Es lo mismo que hace la línea de tendencia de Excel, que vas a usar en los [modelos lineales](../../LAyGD/ingreso/apuntes/2027-01-09_modelos-lineales.md).

## Para qué te sirve

- **En el ingreso:** las dos unidades del cuadernillo resuelven los problemas con GeoGebra y con Excel. Si lo usás desde el primer día, la semana 5 te resulta mucho más liviana.
- **En la carrera:** Cálculo I e Introducción al Álgebra trabajan con gráficos de funciones, rectas y sistemas.
- **Para pensar:** ver el gráfico te avisa cuando una cuenta dio algo raro. Si la solución es *x* = 10 pero las rectas se cortan cerca de 2, algo está mal.

## Preguntas de práctica

1. ¿Cómo escribís en GeoGebra el punto (2,5; 6.000) y la función *f(x) = 1,5x² − 3*?
2. Graficá *f(x) = 2x − 4* y *g(x) = −x + 5*. ¿En qué punto se cortan? ¿Qué comando usaste?
3. ¿En qué punto corta *f(x) = 2x − 4* al eje *x*? ¿Qué comando lo encuentra?
4. Resolvé *3x − 5 = 10* en la vista CAS y comprobalo a mano.
5. Explicá con tus palabras **por qué** en GeoGebra escribís (2.5, 6000) y no (2,5, 6000). ¿Qué entendería GeoGebra con la segunda forma?

---

## Respuestas

1. `(2.5, 6000)` y `f(x) = 1.5x^2 - 3`. Punto para los decimales, coma para separar las coordenadas, sin punto de miles y ^ para la potencia.
2. `Interseca(f, g)` da **(3, 2)**. A mano: *2x − 4 = −x + 5* → *3x = 9* → *x = 3*, y *f(3) = 2*.
3. `Raíz(f)` da **(2, 0)**: *2x − 4 = 0* → *x = 2*.
4. `Resuelve(3x - 5 = 10)` da **{x = 5}**. A mano: *3x = 15* → *x = 5*. Verificación: *3 · 5 − 5 = 10*. ✔
5. En GeoGebra la coma **separa** las coordenadas, y el punto es la coma decimal. Con (2,5, 6000), GeoGebra vería **tres** números (2, 5 y 6000), o sea, un punto en el espacio en vez de uno en el plano. Por eso los decimales van con punto: es la forma de escribir números en inglés, que es la que usa GeoGebra.
