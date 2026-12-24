# Potencias, raíces y operaciones combinadas

- **Carreras:** ingreso de la UNdeC, Matemática. Las potencias se usan en los modelos exponenciales del ingreso de la LAyGD.
- **Fuente:** elaboración propia para Night. Base: [cuadernillo de Matemática del ingreso, Escuela de Ingeniería de la UNdeC](https://drive.google.com/file/d/1o7X_kMkdw4lMEDInC9K7J3uf5fWhsVik/view), "Potenciación", "Radicación" y "Operaciones combinadas".
- **Fecha:** 2026-12-24
- **Días del plan:** 2/1

## En palabras simples

Una **potencia** es una multiplicación repetida: 5³ = 5 · 5 · 5. Una **raíz** hace el camino de vuelta: ∛125 pregunta "¿qué número, multiplicado tres veces por sí mismo, da 125?".

Las **operaciones combinadas** son cuentas con todo mezclado. Hay un orden acordado, para que a todo el mundo le dé lo mismo.

## Conceptos clave

En 5³, el 5 es la **base** y el 3 el **exponente**. En ∛8, el 3 es el **índice** y el 8 el **radicando**.

### Propiedades de las potencias

| Propiedad | Regla | Ejemplo |
|---|---|---|
| Producto de igual base | se **suman** los exponentes | 2² · 2³ = 2⁵ = 32 |
| Cociente de igual base | se **restan** | 2⁵ ÷ 2³ = 2² = 4 |
| Potencia de una potencia | se **multiplican** | (2²)³ = 2⁶ = 64 |
| Exponente 0 | da 1 (con base distinta de 0) | 15⁰ = 1 |
| Potencia de un producto | va a cada factor | (4 · 2)² = 4² · 2² = 64 |

### Propiedades de las raíces

- **Se reparten en productos y cocientes:** ∛(8 · 27) = ∛8 · ∛27 = 2 · 3 = 6.
- **Raíz de una raíz:** se multiplican los índices. La raíz cuadrada de √16 es la raíz cuarta de 16, que es 2.
- **Índice par con radicando negativo:** no existe en los reales. √(−4) no tiene solución. Con índice impar sí: ∛(−8) = −2.

### El error más común

**Ni la potencia ni la raíz se reparten en sumas o restas:**

- (6 + 3)² = 9² = 81, pero 6² + 3² = 45.
- √(16 + 9) = √25 = 5, pero √16 + √9 = 7.

### El orden de las operaciones

1. **Separar en términos:** los signos + y − que están fuera de paréntesis cortan la cuenta en pedazos.
2. **Resolver lo de adentro de los paréntesis.**
3. **Potencias y raíces.**
4. **Multiplicaciones y divisiones**, de izquierda a derecha.
5. **Sumas y restas**, de izquierda a derecha.

## Un ejemplo

**6 · (3 · 3 + 2 · 5) − (119 ÷ 7 − 4) · 8 + 168 ÷ 12** (es el ejercicio 9.a del cuadernillo)

1. Hay **tres términos**: 6 · (…), (…) · 8 y 168 ÷ 12.
2. Primer paréntesis: 9 + 10 = 19. Segundo: 17 − 4 = 13.
3. Productos y cocientes: 6 · 19 = 114; 13 · 8 = 104; 168 ÷ 12 = 14.
4. Sumas y restas: 114 − 104 + 14 = **24**.

**Trampa en el último paso:** no es 114 − (104 + 14). Se va de izquierda a derecha.

## Para qué te sirve

- **Interés compuesto y poblaciones** son potencias: 1.000 · 1,05³.
- **Excel, SQL y Python** respetan este mismo orden. Ante la duda, poné paréntesis: no cuestan nada y evitan errores.
- **El desvío estándar** es la raíz de un promedio de cuadrados.

## Preguntas de práctica

1. Escribí como una sola potencia: 3⁴ · 3² ÷ 3³.
2. Calculá: 2 + 3 · 4² − 10 ÷ 5.
3. Alguien dice que √(36 + 64) es 6 + 8 = 14. ¿Está bien?
4. Calculá: (2³ − √49)⁵ + 3 · (−2)².
5. Explicá con tus palabras por qué 2³ · 2⁴ es 2⁷ y no 2¹².

---

## Respuestas

1. 3⁴⁺²⁻³ = 3³ = 27.
2. **48.** 4² = 16; 3 · 16 = 48; 10 ÷ 5 = 2; 2 + 48 − 2 = 48.
3. No. Primero se suma: √100 = 10. La raíz no se reparte en una suma.
4. **13.** 2³ = 8 y √49 = 7, entonces (1)⁵ = 1. (−2)² = 4 y 3 · 4 = 12. Total: 13.
5. 2³ son tres 2 multiplicados y 2⁴ son cuatro 2. Juntos son siete 2 multiplicados. Los exponentes cuentan cuántas veces aparece la base: por eso se suman.
