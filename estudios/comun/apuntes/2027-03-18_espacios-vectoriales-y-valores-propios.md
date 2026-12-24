# Espacios vectoriales y valores propios: una primera mirada

- **Carreras:** Álgebra (Ciencia de Datos, UNdeC). En la LAyGD aparece en Álgebra Matricial (2.º cuatrimestre).
- **Fuente:** elaboración propia para Night, a partir de los contenidos mínimos del plan de la UNdeC. **Sin fuente externa consultada para este tema:** los ejemplos se comprobaron con un programa, pero contrastá las definiciones con la cátedra. Para profundizar, [Álgebra lineal: teoría, práctica (UNC, 2023)](http://hdl.handle.net/11086/548508), que no pude abrir desde acá.
- **Fecha:** 2026-12-24
- **Días del plan:** 18/3. Antes: [vectores](2027-02-15_vectores.md), [método de Gauss](2027-03-01_metodo-de-gauss.md) y [matrices](2027-03-16_matrices-y-determinantes.md).

## En palabras simples

Un **espacio vectorial** es un lugar donde podés **sumar y estirar sin salirte**. El plano es uno: sumás dos flechas y sigue siendo una flecha del plano.

Una **base** es el conjunto mínimo de flechas con el que llegás a todos lados. En una ciudad cuadriculada alcanza con "una cuadra al este" y "una al norte".

Un **vector propio** de una matriz es una flecha especial: cuando la matriz la transforma, **no cambia de dirección**, solo se estira o se achica. Cuánto se estira es el **valor propio** (o autovalor).

## Conceptos clave

- **Combinación lineal:** sumar vectores multiplicados por números: 2 · (1; 0) + 3 · (0; 1) = (2; 3).
- **Generar:** un conjunto genera un espacio si sus combinaciones llegan a todo.
- **Linealmente independientes:** ninguno se puede armar con los otros. Ninguno sobra.
- **Base:** genera todo **y** es independiente.
- **Dimensión:** cuántos vectores tiene una base. El plano, 2; el espacio, 3.
- **Subespacio:** un espacio adentro de otro. Tiene que **contener al cero**: una recta que pasa por el origen es subespacio; una que no pasa, no.
- **Valor y vector propio:** A · v = λ · v, con v distinto de cero.
- **Cómo se encuentran los λ:** resolviendo det(A − λI) = 0, que se llama ecuación característica.

**Para saber si unos vectores son independientes:** ponelos como filas y hacé Gauss. Si ninguna fila queda en cero, lo son.

## Un ejemplo

**A tiene filas (2, 1) y (1, 2).**

1. A − λI tiene filas (2 − λ, 1) y (1, 2 − λ).
2. Su determinante: (2 − λ)² − 1 = 0. Entonces 2 − λ = ±1, y **λ = 1 o λ = 3**.
3. Para λ = 3 pruebo v = (1; 1): A · v = (2 + 1; 1 + 2) = (3; 3) = 3 · (1; 1). Se estiró al triple, en la misma dirección.
4. Para λ = 1, v = (1; −1): A · v = (2 − 1; 1 − 2) = (1; −1). Quedó igual.
5. En cambio (1; 0) va a (2; 1): **cambió de dirección**, no es vector propio.

## Para qué te sirve

- **Reducir dimensiones:** la técnica de componentes principales (PCA) usa vectores propios para resumir muchas columnas en pocas.
- **Independencia** es la idea de "columnas que no repiten información". La **normalización** en bases de datos busca algo parecido.

## Preguntas de práctica

1. ¿(1; 2) y (2; 4) son linealmente independientes?
2. Escribí (5; −1) como combinación de (1; 1) y (1; −1).
3. ¿La recta y = x + 1 es un subespacio del plano?
4. La matriz de filas (4, 0) y (0, −2), ¿qué valores propios tiene?
5. Explicá con tus palabras por qué tres vectores del plano nunca pueden ser independientes.

---

## Respuestas

1. No: el segundo es el doble del primero.
2. a + b = 5 y a − b = −1, así que a = 2 y b = 3.
3. No: no pasa por el (0; 0).
4. 4 y −2. En una matriz diagonal, son los de la diagonal.
5. Con dos que no estén alineados ya llegás a cualquier punto del plano. El tercero, entonces, se puede armar con esos dos: siempre sobra uno.
