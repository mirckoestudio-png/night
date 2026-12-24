# Conjuntos numéricos: naturales, enteros, racionales, irracionales y reales

- **Carreras:** ingreso de la UNdeC, Matemática (campo numérico). Es base para el ingreso de la LAyGD, Cálculo (LAyGD y Ciencia de Datos) y Matemática I (Desarrollo Web).
- **Fuente:** elaboración propia para Night. Base: [cuadernillo de Matemática del ingreso, Escuela de Ingeniería de la UNdeC](https://drive.google.com/file/d/1o7X_kMkdw4lMEDInC9K7J3uf5fWhsVik/view), "Campo numérico", "Números naturales" y "Números racionales".
- **Fecha:** 2026-12-24
- **Días del plan:** 28/12

## En palabras simples

Los números se fueron inventando porque los que había no alcanzaban. Para contar ovejas sirven 1, 2, 3… Pero si debés plata necesitás los **negativos**. Si partís una torta, necesitás las **fracciones**. Y si medís la diagonal de un cuadrado, aparece un número que no es ninguna fracción: un **irracional**.

Cada grupo nuevo **incluye** a los anteriores, como muñecas rusas.

## Conceptos clave

| Conjunto | Letra | Qué tiene | Qué se pudo hacer que antes no |
|---|---|---|---|
| Naturales | ℕ | 1, 2, 3… (con el cero se escribe ℕ₀) | Contar, sumar y multiplicar |
| Enteros | ℤ | …, −2, −1, 0, 1, 2… | Restar siempre: 5 − 7 = −2 |
| Racionales | ℚ | Todo lo que se escribe como fracción de enteros, con denominador distinto de 0 | Dividir siempre (menos por cero): 5 ÷ 2 |
| Irracionales | 𝕀 | Los que **no** se pueden escribir como fracción: √2, π | Medir cualquier longitud |
| Reales | ℝ | Racionales e irracionales juntos: toda la recta | |

- **Cómo queda la inclusión:** ℕ está dentro de ℤ, ℤ dentro de ℚ, y ℚ dentro de ℝ. Los irracionales están en ℝ, pero afuera de ℚ.
- **Cómo reconocer un racional por sus decimales:** los decimales **terminan** (0,75) o **se repiten** para siempre (0,333…). Si siguen sin fin y sin repetirse, es irracional.
- **Discreto y denso:** entre 3 y 4 no hay otro entero (ℤ es **discreto**). Entre dos fracciones siempre hay infinitas más (ℚ es **denso**).
- **Operación cerrada:** cuando el resultado siempre queda en el mismo conjunto. La suma es cerrada en ℕ; la resta no, porque 5 − 7 se escapa.

### Las propiedades de las operaciones

| Propiedad | Qué dice | ¿Suma y producto? | ¿Resta y división? |
|---|---|---|---|
| Conmutativa | El orden no cambia el resultado: a + b = b + a | Sí | **No**: 5 − 3 no es 3 − 5 |
| Asociativa | No importa cómo agrupás: (a + b) + c = a + (b + c) | Sí | **No**: 8 − (3 − 2) = 7, y (8 − 3) − 2 = 3 |
| Neutro | Un número que no cambia nada: 0 en la suma, 1 en el producto | Sí | |
| Distributiva | (a + b) · c = a · c + b · c | Une las dos | La división, solo si la suma está **arriba**: (4 + 6) ÷ 2 = 4 ÷ 2 + 6 ÷ 2 |

**Un signo menos antes de un paréntesis cambia todo lo de adentro:** a − (b − c) = a − b + c.

## Un ejemplo

¿Dónde va cada número?

- **−4** es entero (y por lo tanto racional y real), pero no natural.
- **0,75** es racional: 3/4.
- **√9** parece irracional, pero vale 3. Es natural. **Primero se calcula y después se clasifica.**
- **√5** = 2,2360679… no termina ni se repite: es irracional.
- **0,222…** es racional: 2/9.

## Para qué te sirve

- **En SQL**, el tipo de dato de una columna sale de acá: `INTEGER` para enteros y `REAL` (o `DECIMAL`) para números con decimales.
- **En los problemas del ingreso**, la respuesta puede tener que ser natural: no hay 2,5 personas.
- **En programación**, 0,1 + 0,2 no da exactamente 0,3, porque la computadora guarda aproximaciones. Por eso la plata no se guarda con decimales comunes.

## Preguntas de práctica

1. Decí a qué conjuntos pertenece cada uno: 7; −2; 0; 1/3; √16; π.
2. Sacá los paréntesis y calculá: 3 − (4 + (12 − 7) − 11).
3. Verdadero o falso, con un ejemplo: "la resta de dos números naturales siempre es natural".
4. ¿Existe un número entero que multiplicado por 5 dé 1? ¿Y un racional?
5. Explicá con tus palabras por qué entre 0,1 y 0,2 hay infinitos números, y entre 1 y 2 no hay ningún entero.

---

## Respuestas

1. 7: natural, entero, racional y real. −2: entero, racional y real. 0: entero, racional y real (y natural si se usa ℕ₀). 1/3: racional y real. √16 = 4: natural, entero, racional y real. π: irracional y real.
2. **5.** Adentro: 12 − 7 = 5; 4 + 5 − 11 = −2; y 3 − (−2) = 5.
3. Falso: 5 − 7 = −2, que no es natural.
4. Entero, no. Racional, sí: 1/5, porque 5 · 1/5 = 1. Se llama **inverso**.
5. Siempre podés agregar un decimal más: 0,11; 0,111; 0,1111… Los racionales son densos. Los enteros van de uno en uno: después del 1 viene el 2, sin nada en el medio.
