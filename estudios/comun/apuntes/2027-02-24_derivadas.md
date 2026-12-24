# Derivadas: qué tan rápido cambia algo, y dónde está el máximo

- **Carreras:** Cálculo I (LAyGD, unidad 3) y Cálculo (Ciencia de Datos, UNdeC).
- **Fuente:** elaboración propia para Night. Base: [Cálculo, OpenStax (en español, CC BY-NC-SA 4.0)](https://github.com/openstax/osbooks-calculo-bundle), volumen 1, "Definir la derivada", "La derivada como función", "Reglas de diferenciación", "Las derivadas y la forma de un gráfico" y "Problemas de optimización aplicados".
- **Fecha:** 2026-12-24
- **Días del plan:** 24 y 25/2; 3/3. Antes: [límites](2027-02-17_limites-y-continuidad.md).

## En palabras simples

La **derivada** mide **qué tan rápido cambia algo en un instante**. Es el velocímetro del auto: no dice cuánto recorriste, sino a cuánto vas ahora.

En un gráfico, es la **pendiente** de la recta que apenas toca la curva en un punto (la **tangente**). En una recta, la pendiente es siempre la misma; en una curva cambia, y la derivada te la da en cada lugar.

Y tiene un premio: en la cima y en el valle, la curva está plana. **Donde la derivada es 0, puede haber un máximo o un mínimo.**

## Conceptos clave

- **Tasa media:** cuánto cambió en un intervalo: (f(b) − f(a)) ÷ (b − a).
- **Derivada:** el límite de esa tasa cuando el intervalo se achica a cero: f′(a) = lím(h→0) (f(a + h) − f(a)) ÷ h.
- **Dónde no existe:** en saltos, en esquinas (|x| en 0) y en tangentes verticales.
- **Unidades:** las de y por cada una de x: km/h, pesos por unidad.

## Las reglas

| Función | Derivada | Ejemplo |
|---|---|---|
| Constante | 0 | 7 → 0 |
| xⁿ | n · xⁿ⁻¹ | x³ → 3x² |
| k · f | k · f′ | 5x² → 10x |
| f ± g | f′ ± g′ | x² + 3x → 2x + 3 |
| f · g | f′ · g + f · g′ | x · eˣ → eˣ + x · eˣ |
| f ÷ g | (f′ · g − f · g′) ÷ g² | |
| f(g(x)) (regla de la cadena) | f′(g(x)) · g′(x) | (2x + 1)³ → 3(2x + 1)² · 2 |
| eˣ | eˣ | |
| ln x | 1/x | |

**Truco:** √x es x^(1/2) y 1/x es x⁻¹. Así usás la regla de la potencia.

## Máximos y mínimos

- **f′ > 0:** crece. **f′ < 0:** decrece.
- **Punto crítico:** donde f′ = 0 o no existe. Es candidato, no garantía: en x³, la derivada en 0 es 0 y no hay ni máximo ni mínimo.
- **Segunda derivada:** si f′′ < 0 es un máximo (la curva abre hacia abajo); si f′′ > 0, un mínimo.
- **En un intervalo cerrado**, mirá también los **extremos**.

**Pasos para un problema:** dibujá, nombrá las variables, escribí lo que querés maximizar **con una sola variable**, derivá, igualá a 0 y comprobá que sea lo que buscabas.

## Un ejemplo

**La velocidad en un instante.** Una pelota cae s(t) = 5t² metros. ¿A qué velocidad va a los 2 segundos?

| Intervalo | Velocidad media |
|---|---|
| de 2 a 3 | 25 |
| de 2 a 2,1 | 20,5 |
| de 2 a 2,01 | 20,05 |

Se acerca a **20 m/s**. Con la regla: s′(t) = 10t, y s′(2) = 20.

**El corral.** Con 40 m de alambre, armar el corral rectangular más grande.

1. 2x + 2y = 40, así que y = 20 − x.
2. Área: A(x) = x(20 − x) = 20x − x².
3. A′(x) = 20 − 2x = 0, entonces **x = 10** e y = 10.
4. A′′ = −2 < 0: es un máximo. Área: **100 m²**, un cuadrado.

Es el vértice de la parábola del ingreso, encontrado de otra forma. La ventaja: esto anda con cualquier función.

## Para qué te sirve

- **Costo marginal:** cuánto cuesta producir una unidad más.
- **Aprendizaje automático:** los modelos aprenden buscando el mínimo del error, siguiendo la derivada cuesta abajo (descenso por gradiente).

## Preguntas de práctica

1. La temperatura es T(t), en grados, con t en horas. ¿Qué quiere decir T′(3) = −2?
2. Derivá: 4x³ − 6x + 9; √x; 1/x.
3. Derivá (x² + 1)⁴.
4. Encontrá los máximos y mínimos de f(x) = x³ − 3x.
5. Explicá con tus palabras por qué en un máximo suave la derivada tiene que ser 0.

---

## Respuestas

1. Que a las 3 horas la temperatura está **bajando** a razón de 2 grados por hora.
2. 12x² − 6; 1/(2√x); −1/x².
3. 4(x² + 1)³ · 2x = **8x(x² + 1)³**.
4. f′ = 3x² − 3 = 0 en x = ±1. f′′ = 6x: en −1 es negativa, hay un **máximo local** en (−1; 2); en 1 es positiva, un **mínimo local** en (1; −2).
5. Antes de la cima subís (derivada positiva) y después bajás (negativa). Para pasar de positiva a negativa sin saltos, tiene que pasar por 0: en la cima el piso está horizontal.
