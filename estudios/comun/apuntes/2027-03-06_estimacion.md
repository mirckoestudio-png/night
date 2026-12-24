# Estimación: qué puedo decir de todos mirando a unos pocos

- **Carreras:** Probabilidad y Estadística (Ciencia de Datos, UNdeC) e Inferencia Estadística (LAyGD, 2.º año).
- **Fuente:** elaboración propia para Night. Base: [Introducción a la estadística, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-introduccion-estadistica), capítulos 1, 7 y 8 ("Datos, muestreo y variación", "Teorema del límite central de medias muestrales", "La media de una población utilizando la distribución normal" y "Una proporción de la población").
- **Fecha:** 2026-12-24
- **Días del plan:** 6/3. Antes: [variables aleatorias](2027-02-20_variables-aleatorias.md).

## En palabras simples

Para saber si la sopa está salada no te la tomás toda: probás **una cucharada**. Eso es estimar. Pero hay dos cuidados: **revolver antes** (que la muestra represente a todos) y aceptar que la cucharada **no es exacta**.

Por eso no se dice "el promedio es 52", sino "está entre 49 y 55, con 95 % de confianza".

## Conceptos clave

- **Población y muestra:** todos, y los que mirás.
- **Parámetro:** el número verdadero de la población (μ, p). Casi nunca se conoce.
- **Estimador (estadístico):** el que calculás con la muestra (x̄, p′).
- **Muestra aleatoria:** cada persona tiene la misma oportunidad de entrar. Preguntarles solo a tus contactos es una **muestra de conveniencia**, y suele estar **sesgada**.
- **Una muestra grande no arregla un sesgo.** Miles de respuestas del lugar equivocado siguen siendo del lugar equivocado.

### Teorema del límite central

Si sacás muchas muestras grandes y anotás el **promedio** de cada una, esos promedios forman una campana, **aunque los datos originales no la formen**. El centro es la media verdadera y el desvío es:

**Error estándar = σ ÷ √n**

La raíz tiene una consecuencia: para reducir el error a la mitad, necesitás **cuatro veces** más datos.

### Intervalo de confianza

**estimación ± margen de error**, con margen = z × error estándar.

| Confianza | z |
|---|---|
| 90 % | 1,645 |
| **95 %** | **1,96** |
| 99 % | 2,576 |

- Más confianza: intervalo **más ancho**. Más datos: **más angosto**.
- **Para una proporción:** p′ ± z · √(p′ · (1 − p′) ÷ n).
- **Con muestras chicas** y σ desconocido se usa la **t de Student** en lugar de z: da un poco más ancho.

**Qué quiere decir 95 %:** si repitieras el estudio muchas veces, cerca de 95 de cada 100 intervalos contendrían el valor verdadero. **No** quiere decir que el 95 % de los datos esté adentro.

## Un ejemplo

**Minutos de estudio.** Una muestra de 100 estudiantes da un promedio de 52 minutos, y se sabe que σ = 15.

1. Error estándar: 15 ÷ √100 = 1,5.
2. Margen: 1,96 · 1,5 = 2,94.
3. Intervalo: 52 ± 2,94 → **entre 49,06 y 54,94** minutos.

**Una encuesta.** De 400 personas, 240 prefieren cursar a distancia. p′ = 0,6.

Margen: 1,96 · √(0,6 · 0,4 ÷ 400) = 1,96 · 0,0245 = 0,048. **Entre 55,2 % y 64,8 %**. Todo el intervalo está arriba del 50 %, así que se puede hablar de mayoría.

## Para qué te sirve

- **Leer encuestas:** si dos candidaturas difieren en 2 puntos y el margen es 3, no se sabe quién va adelante.
- **Pruebas A/B** en una página: ¿la versión nueva anda mejor, o fue casualidad?

## Preguntas de práctica

1. ¿Parámetro o estadístico? a) el promedio de tu muestra de 50 personas; b) el promedio de todo el país.
2. Con σ = 20 y n = 64, calculá el margen de error al 95 %.
3. Si querés la mitad de ese margen, ¿cuántos datos necesitás?
4. Una encuesta en una red social junta 20.000 respuestas sobre si la gente usa redes sociales. ¿Qué problema tiene?
5. Explicá con tus palabras por qué pedir más confianza hace más ancho el intervalo.

---

## Respuestas

1. a) Estadístico. b) Parámetro.
2. 1,96 · 20 ÷ 8 = **4,9**.
3. Cuatro veces más: **256**.
4. Solo contestan quienes ya usan redes: está sesgada. El tamaño no lo arregla.
5. Para estar más seguro de atrapar algo, usás una red más grande. "Mide entre 1 y 3 metros" es casi seguro, pero dice poco.
