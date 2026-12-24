# Resolver problemas: pensamiento computacional y sucesiones

- **Carreras:** ingreso de la UNdeC, Lógica (clase 1). Es la base de Algoritmos y Estructuras de Datos, en las dos tecnicaturas.
- **Fuente:** elaboración propia para Night. Base: [cuadernillo de Lógica del ingreso, Escuela de Ingeniería de la UNdeC](https://drive.google.com/file/d/167SxUCRNyFJwFHTAEHCaSY_5nGGnBUKq/view), clase 1. Para la parte de fórmulas, [Precálculo, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-precalculo), "Secuencias aritméticas" y "Secuencias geométricas".
- **Fecha:** 2026-12-24
- **Días del plan:** 6/1

## En palabras simples

**Pensamiento computacional** no es usar la computadora. Es una forma de atacar problemas: partirlos, buscar lo que se repite, sacar lo que sobra y escribir los pasos.

Una **sucesión** es una lista de números (o letras) que sigue una regla. El juego es descubrirla mirando **qué pasa entre uno y el siguiente**.

## Conceptos clave

### Las etapas para resolver un problema

1. **Descomponer:** partirlo en problemas más chicos.
2. **Reconocer patrones:** ¿se parece a algo que ya resolví?
3. **Abstraer:** quedarse con lo importante y tirar el resto.
4. **Armar el algoritmo:** escribir los pasos en orden.
5. **Evaluar y depurar:** probarlo y corregir errores.
6. **Resolver:** aplicarlo.

El término viene de ideas de Seymour Papert, y lo desarrolló Jeannette Wing.

### Tipos de sucesiones

| Tipo | Regla | Ejemplo | Fórmula del término n |
|---|---|---|---|
| Aritmética | suma siempre lo mismo (d) | 4, 7, 10, 13… | a₁ + d · (n − 1) |
| Geométrica | multiplica siempre por lo mismo (r) | 3, 6, 12, 24… | a₁ · rⁿ⁻¹ |
| De diferencias que crecen | lo que se suma también sigue una regla | 1, 5, 12, 22… (+4, +7, +10) | |
| Intercaladas | son dos sucesiones mezcladas | T, 125, S, 25, R, 5… | |
| De letras | se cuentan lugares en el abecedario | A, D, G, J… | |

### Cómo descubrir la regla

1. Escribí las **diferencias** entre vecinos. ¿Son iguales? Es aritmética.
2. Si no, probá **dividir** cada uno por el anterior. ¿Da siempre lo mismo? Es geométrica.
3. Si las diferencias cambian, buscá la regla **de las diferencias**.
4. Si nada anda, mirá **uno sí y uno no**: pueden ser dos sucesiones.
5. Con letras, pasalas a números. Fijate si el problema cuenta la Ñ.

## Un ejemplo

**1 chocolate por 1 ejercicio, 5 por 2, 12 por 3, 22 por 4. ¿Cuántos por 5?** (del cuadernillo)

1. Diferencias: 5 − 1 = 4; 12 − 5 = 7; 22 − 12 = 10.
2. No son iguales, pero 4, 7, 10 suma siempre 3.
3. La próxima diferencia es 13, así que 22 + 13 = **35 chocolates**.

**T; 125; S; 25; R; 5; Q; …** Son dos mezcladas. Las letras van para atrás: T, S, R, Q. Los números se dividen por 5: 125, 25, 5. Siguen el **1** y la **P**.

## Para qué te sirve

- **Modelos lineales y exponenciales** del ingreso: una sucesión aritmética es el modelo lineal, y una geométrica, el exponencial, vistos de a pasos.
- **Programar:** "partir, buscar el patrón, escribir los pasos" es exactamente lo que se hace.

## Preguntas de práctica

1. ¿Qué sigue? 7, 11, 15, 19, …
2. ¿Qué sigue? 2, 6, 18, 54, …
3. ¿Qué sigue? 1, 2, 4, 7, 11, …
4. ¿Qué dos términos siguen? 10, 3, 20, 6, 30, 9, …
5. En la sucesión 7, 11, 15, 19…, ¿cuál es el término número 50? Explicá con tus palabras por qué se multiplica por 49 y no por 50.

---

## Respuestas

1. **23** (suma 4).
2. **162** (multiplica por 3).
3. **16** (suma 1, 2, 3, 4, y ahora 5).
4. **40 y 12.** Son dos mezcladas: 10, 20, 30, 40 y 3, 6, 9, 12.
5. **203**: 7 + 4 · 49 = 7 + 196. Para llegar al segundo término sumás una vez, al tercero dos veces, y al número 50, 49 veces: el primero ya lo tenés sin sumar nada.
