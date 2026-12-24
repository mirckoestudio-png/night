# Correlación y regresión: ¿estas dos cosas van juntas?

- **Carreras:** Probabilidad y Estadística (Ciencia de Datos, UNdeC) y Modelos Lineales (LAyGD).
- **Fuente:** elaboración propia para Night. Base: [Introducción a la estadística, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-introduccion-estadistica), capítulo 12 ("Diagramas de dispersión", "La ecuación de regresión" y "Predicción").
- **Fecha:** 2026-12-24
- **Días del plan:** 18/3. Antes: [modelos lineales](../../LAyGD/ingreso/apuntes/2027-01-09_modelos-lineales.md).

## En palabras simples

¿Quien estudia más saca mejor nota? Dibujás un punto por persona (horas, nota) y mirás la nube. Si los puntos se acomodan más o menos en una línea, hay **correlación**.

La **regresión** traza la recta que mejor resume esa nube, y con ella podés **predecir**. Es la recta de tendencia que ya usaste en el ingreso, ahora entendida por dentro.

## Conceptos clave

- **Variable explicativa (x)** y **variable de respuesta (y).**
- **Coeficiente de correlación, r:** entre −1 y 1.

| r | Qué se ve |
|---|---|
| cerca de 1 | suben juntas, casi en línea |
| cerca de 0 | no hay relación **lineal** (puede haber otra: una U) |
| cerca de −1 | una sube y la otra baja |

- **Recta de regresión:** ŷ = a + b·x. **b** es cuánto cambia y, en promedio, por cada unidad de x.
- **Residuo:** valor real menos valor predicho. Lo que la recta no explicó.
- **Mínimos cuadrados:** la recta elegida es la que hace mínima la **suma de los residuos al cuadrado**. Al cuadrado, para que los de arriba y los de abajo no se cancelen.
- **r²:** qué parte de la variación de y explica la recta.
- **Interpolar** (dentro del rango de los datos) es razonable; **extrapolar** (afuera), arriesgado.
- **Valores atípicos:** uno solo puede mover toda la recta. **Siempre mirá el gráfico.**

### Correlación no es causalidad

Las ventas de helado y los ahogamientos suben juntos. El helado no ahoga a nadie: hace **calor**. Es una **variable oculta**. Para hablar de causa hace falta un experimento con grupos armados al azar.

**En Excel:** `COEF.DE.CORREL`, `PENDIENTE` e `INTERSECCION.EJE`. En las dos últimas, primero van las y.

## Un ejemplo

Horas de estudio (x) y nota (y) de cinco personas (datos inventados):

| x | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| y | 4 | 5 | 5 | 7 | 9 |

1. Promedios: x̄ = 3, ȳ = 6.
2. Suma de (x − x̄)(y − ȳ) = 4 + 1 + 0 + 1 + 6 = 12. Suma de (x − x̄)² = 10.
3. b = 12 ÷ 10 = **1,2**. a = 6 − 1,2 · 3 = **2,4**. La recta: **ŷ = 2,4 + 1,2x**.
4. Suma de (y − ȳ)² = 16. r = 12 ÷ √(10 · 16) = **0,95**, y r² = **0,90**.
5. Para 3,5 horas: 2,4 + 4,2 = **6,6**. Para 10 horas daría 14,4: **no existe esa nota**. Eso es extrapolar.

## Para qué te sirve

- Es el primer modelo de **aprendizaje automático** que se estudia, y muchas veces alcanza.
- Te hace desconfiar bien de los titulares del tipo "tomar café mejora las notas".

## Preguntas de práctica

1. ¿Cuál indica una relación lineal más fuerte: r = −0,9 o r = 0,6?
2. Con ŷ = 50 + 3x (x en años de experiencia, y en miles de pesos por hora), ¿qué significa el 3?
3. La persona de 4 horas sacó 7. ¿Cuál es su residuo con la recta del ejemplo?
4. En una ciudad, donde hay más bomberos hay más daños en los incendios. ¿Los bomberos causan daño?
5. Explicá con tus palabras por qué r puede dar 0 aunque haya una relación clarísima.

---

## Respuestas

1. **−0,9.** La fuerza la da el tamaño sin el signo; el signo dice la dirección.
2. Que cada año más de experiencia va con 3.000 pesos más por hora, en promedio.
3. Predicho: 2,4 + 4,8 = 7,2. Residuo: 7 − 7,2 = **−0,2**.
4. No. La variable oculta es el tamaño del incendio: los más grandes hacen más daño y llevan más bomberos.
5. Porque r solo mide líneas rectas. En una U, la mitad baja y la mitad sube, y se compensan.
