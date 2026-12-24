# Rectas y planos con vectores

- **Carreras:** Introducción al Álgebra (LAyGD, unidad 3) y Álgebra (Ciencia de Datos, UNdeC).
- **Fuente:** elaboración propia para Night. Base: [Cálculo, OpenStax (en español, CC BY-NC-SA 4.0)](https://github.com/openstax/osbooks-calculo-bundle), "Ecuaciones de líneas y planos en el espacio", y [Precálculo, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-precalculo), "Funciones lineales".
- **Fecha:** 2026-12-24
- **Días del plan:** 22 y 23/2

## En palabras simples

Para describir una **recta** alcanzan dos datos: **por dónde pasa** y **para dónde va**. "Salgo de esta esquina y camino siempre en esta dirección."

Para un **plano** (una mesa, una pared) también: por dónde pasa y **qué flecha sale derecho de él**. Esa flecha perpendicular se llama **normal**.

## Conceptos clave

### La misma recta, escrita de tres formas

Pasa por P(1; 2) con dirección v = (3; 6):

| Forma | Cómo queda |
|---|---|
| Vectorial | (x; y) = (1; 2) + t · (3; 6) |
| Paramétrica | x = 1 + 3t ; y = 2 + 6t |
| Explícita | y = 2x |

- **t** es el parámetro: con t = 0 estás en P, con t = 1 avanzaste un paso completo de v.
- **Pendiente** desde el vector: lo que sube sobre lo que avanza: 6 ÷ 3 = 2.

### Paralelas y perpendiculares

- **Paralelas:** mismo m. Con vectores, uno es múltiplo del otro.
- **Perpendiculares:** m₁ · m₂ = −1. Con vectores, su producto escalar es 0. Si una tiene pendiente 2, la perpendicular tiene −1/2.
- **En el espacio** hay un caso más: rectas **alabeadas**, que no se cortan ni son paralelas, como una calle y un puente que la cruza por arriba.

## Planos

Un plano que pasa por P(x₀; y₀; z₀) con normal n = (a; b; c):

a(x − x₀) + b(y − y₀) + c(z − z₀) = 0, que se ordena como **ax + by + cz + d = 0**.

**Los coeficientes de x, y, z son el vector normal.** Con eso solo ya sabés cómo está puesto.

- **Planos paralelos:** normales paralelas.
- **Planos perpendiculares:** normales perpendiculares.
- **Con tres puntos A, B y C** (no alineados): la normal es AB × AC.
- **Dos planos que se cortan** forman una recta. Por eso un sistema de 2 ecuaciones con 3 incógnitas suele tener infinitas soluciones.

## Un ejemplo

**El plano que pasa por P(1; 0; 2) con normal (2; −1; 3).**

1. 2(x − 1) − 1(y − 0) + 3(z − 2) = 0.
2. Ordeno: 2x − y + 3z − 8 = 0.
3. Verifico con P: 2 − 0 + 6 − 8 = 0. Está.
4. ¿(4; 0; 0) está? 8 − 0 + 0 − 8 = 0. Sí.

**La perpendicular a y = 2x que pasa por (4; 1).** La pendiente es −1/2. Entonces 1 = −1/2 · 4 + b, y b = 3: **y = −x/2 + 3**.

## Para qué te sirve

- **Sistemas de ecuaciones:** cada ecuación con 3 incógnitas es un plano, y resolver el sistema es buscar dónde se cortan.
- **Aprendizaje automático:** muchos clasificadores trazan una recta o un plano que separa dos grupos.

## Preguntas de práctica

1. Escribí en forma paramétrica la recta que pasa por A(2; −1) y B(5; 3).
2. ¿y = 3x − 1 y 6x − 2y = 8 son paralelas?
3. Escribí la perpendicular a y = −4x + 1 que pasa por (8; 5).
4. ¿El punto (1; 1; 1) está en el plano 3x − 2y + z = 2?
5. Explicá con tus palabras por qué alcanza un punto y un vector normal para que haya un solo plano.

---

## Respuestas

1. El vector es (3; 4): x = 2 + 3t ; y = −1 + 4t.
2. Sí: la segunda es y = 3x − 4. Misma pendiente, distinta ordenada.
3. Pendiente 1/4: 5 = 8/4 + b, b = 3. **y = x/4 + 3**.
4. Sí: 3 − 2 + 1 = 2.
5. La normal fija la inclinación: como apoyar un cartón en la punta de un lápiz, perpendicular. Hay infinitos cartones paralelos con esa inclinación, y el punto elige uno solo.
