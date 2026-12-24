# Enteros y divisibilidad: signos, valor absoluto, primos, MCD y mcm

- **Carreras:** ingreso de la UNdeC, Matemática (números enteros). Es base para las fracciones y para los problemas de Lógica.
- **Fuente:** elaboración propia para Night. Base: [cuadernillo de Matemática del ingreso, Escuela de Ingeniería de la UNdeC](https://drive.google.com/file/d/1o7X_kMkdw4lMEDInC9K7J3uf5fWhsVik/view), "Los números enteros" y "Divisibilidad" (el problema de los fuegos artificiales es del ejercicio 8).
- **Fecha:** 2026-12-24
- **Días del plan:** 30 y 31/12

## En palabras simples

Los enteros son los números de contar, sus opuestos y el cero. Pensalos como un ascensor: el 0 es la planta baja y los negativos son los subsuelos.

La **divisibilidad** pregunta si algo se puede repartir justo, sin que sobre nada. Sirve para armar grupos iguales y para saber cuándo coinciden dos cosas que se repiten.

## Conceptos clave

- **Opuesto:** el mismo número con el otro signo. Un número más su opuesto da 0.
- **Valor absoluto, |x|:** la distancia al cero. Nunca es negativo: |4| = 4 y |−3| = 3.
- **Orden:** entre dos negativos, es mayor el que está más cerca del cero: −4 > −7.

### La regla de los signos (para multiplicar y dividir)

| | + | − |
|---|---|---|
| **+** | + | − |
| **−** | − | + |

Signos iguales dan positivo; distintos, negativo. **Ojo:** es para multiplicar y dividir. En la suma, −3 − 5 = −8: dos deudas juntas son una deuda más grande.

**En potencias:** base negativa con exponente par da positivo, (−3)⁴ = 81; con exponente impar, negativo, (−3)⁵ = −243. Y el paréntesis importa: **−3⁴ = −81**, porque la potencia agarra solo al 3.

### Criterios de divisibilidad

| Es divisible por | Si… | Ejemplo |
|---|---|---|
| 2 | termina en cifra par | 354 |
| 3 | la suma de sus cifras es múltiplo de 3 | 213 (2 + 1 + 3 = 6) |
| 4 | las dos últimas cifras son múltiplo de 4 | 728 |
| 5 | termina en 0 o en 5 | 1.005 |
| 6 | es divisible por 2 y por 3 | 132 |
| 9 | la suma de sus cifras es múltiplo de 9 | 243 |
| 10 | termina en 0 | 1.560 |
| 11 | sumás las cifras de lugar par, restás las de lugar impar y da 0 o múltiplo de 11 | 121 (2 − 2 = 0) |

- **Primo:** tiene solo dos divisores positivos, el 1 y él mismo: 2, 3, 5, 7, 11, 13… El 1 no es primo.
- **Compuesto:** tiene más divisores, como el 15.
- **Coprimos:** dos números que solo comparten el 1 como divisor, como 8 y 15. No hace falta que sean primos.
- **Factorizar:** escribir un número como producto de primos: 24 = 2³ · 3.

### MCD y mcm

- **MCD (máximo común divisor):** el número más grande que divide a todos. Se multiplican los factores **comunes**, con el **menor** exponente.
- **mcm (mínimo común múltiplo):** el número más chico que es múltiplo de todos. Se multiplican **todos** los factores, con el **mayor** exponente.
- **Cómo saber cuál usar:** ¿estás **partiendo** en grupos iguales lo más grandes posible? MCD. ¿Buscás **cuándo vuelven a coincidir** cosas que se repiten? mcm.

## Un ejemplo

**Fuegos artificiales.** Una batería dispara cada 60 segundos y otra cada 45. Arrancan juntas. ¿Cuándo vuelven a disparar juntas?

1. Es "cuándo coinciden": va el mcm.
2. Factorizo: 60 = 2² · 3 · 5 y 45 = 3² · 5.
3. Todos los factores con el mayor exponente: 2² · 3² · 5 = 4 · 9 · 5 = **180 segundos**.
4. Verifico: 180 ÷ 60 = 3 y 180 ÷ 45 = 4. Las dos cuentas dan justo.

**Bolsitas.** Tengo 18 alfajores, 24 turrones y 30 caramelos, y quiero la mayor cantidad de bolsitas iguales sin que sobre nada. Es repartir: va el MCD.

18 = 2 · 3²; 24 = 2³ · 3; 30 = 2 · 3 · 5. Los comunes con el menor exponente: 2 · 3 = **6 bolsitas**, con 3 alfajores, 4 turrones y 5 caramelos cada una.

## Para qué te sirve

- **Sumar fracciones:** el denominador común es el mcm.
- **Simplificar fracciones:** se divide arriba y abajo por el MCD.
- **Programar:** el resto de la división (`%` en Python y en SQL) te dice si un número es divisible: `17 % 5` da 2.

## Preguntas de práctica

1. Calculá: (−4) · (−5); −4 − 5; (−2)³; −2⁴; |6 − 10|.
2. ¿Por cuáles de estos números es divisible 2.310: 2, 3, 4, 5, 11?
3. ¿8 y 15 son coprimos? ¿Alguno de los dos es primo?
4. Cada caja trae 50 bombones y los venden en bolsitas de 12. ¿Cuál es la menor cantidad de cajas para que no sobre ninguno?
5. Explicá con tus palabras por qué, para el mcm, se usa el **mayor** exponente de cada factor.

---

## Respuestas

1. 20; −9; −8; −16 (sin paréntesis, el signo queda afuera de la potencia); 4.
2. Por 2 (termina en 0), por 3 (2 + 3 + 1 + 0 = 6), por 5 y por 11 (3 + 0 = 3 y 2 + 1 = 3; 3 − 3 = 0). Por 4 no: 10 no es múltiplo de 4.
3. Sí, son coprimos: 8 = 2³ y 15 = 3 · 5 no comparten ningún factor. Ninguno de los dos es primo.
4. **6 cajas.** mcm(50, 12) = 2² · 3 · 5² = 300 bombones. 300 ÷ 50 = 6 cajas, que llenan 25 bolsitas.
5. Porque el resultado tiene que ser múltiplo de todos. Si 24 necesita tres veces el 2, un número con solo dos veces el 2 no se puede dividir justo por 24.
