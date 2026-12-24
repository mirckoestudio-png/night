# El método de Gauss para resolver sistemas

- **Carreras:** Introducción al Álgebra (LAyGD, unidad 4), Álgebra (Ciencia de Datos) y Matemática I (Desarrollo Web), de la UNdeC.
- **Fuente:** elaboración propia para Night. Base: [Precálculo, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-precalculo), "Resolver sistemas con eliminación de Gauss-Jordan" y "Sistemas de ecuaciones lineales: tres variables".
- **Fecha:** 2026-12-24
- **Días del plan:** 1 y 2/3. Antes: [sistemas de ecuaciones](2027-02-02_sistemas-de-ecuaciones.md).

## En palabras simples

Con 2 ecuaciones te arreglás con sustitución. Con 3 o más, es un lío. Gauss es un método **ordenado**, que siempre se hace igual: vas eliminando incógnitas hasta que la última ecuación tiene una sola. Esa se resuelve de una, y después volvés para arriba.

Es el método de **reducción** que ya conocés, escrito sin las letras.

## Conceptos clave

- **Matriz ampliada (o aumentada):** los números del sistema en una tabla. Cada fila es una ecuación, cada columna una incógnita, y la última, los resultados.
- **Las tres operaciones permitidas** (no cambian la solución):
  1. **intercambiar** dos filas;
  2. **multiplicar** una fila por un número distinto de 0;
  3. **sumarle** a una fila un múltiplo de otra.
- **Pivote:** el número que usás para hacer ceros debajo.
- **Forma escalonada:** una escalera de ceros abajo a la izquierda.
- **Gauss-Jordan:** seguir hasta que también haya ceros arriba. Leés la solución directamente.
- **Rango:** cuántas filas **no nulas** quedan al final.

## Un ejemplo

```
 x +  y + z = 6
2x −  y + z = 3
 x + 2y − z = 2
```

**Paso 0.** La matriz ampliada:

| x | y | z | = |
|---|---|---|---|
| 1 | 1 | 1 | 6 |
| 2 | −1 | 1 | 3 |
| 1 | 2 | −1 | 2 |

**Paso 1.** Ceros debajo del primer 1: F2 − 2·F1 y F3 − F1.

| x | y | z | = |
|---|---|---|---|
| 1 | 1 | 1 | 6 |
| 0 | −3 | −1 | −9 |
| 0 | 1 | −2 | −4 |

**Paso 2.** Intercambio F2 y F3 (el 1 es más cómodo) y hago F3 + 3·F2.

| x | y | z | = |
|---|---|---|---|
| 1 | 1 | 1 | 6 |
| 0 | 1 | −2 | −4 |
| 0 | 0 | −7 | −21 |

**Paso 3.** Para arriba: −7z = −21, **z = 3**. Después y − 6 = −4, **y = 2**. Y x + 2 + 3 = 6, **x = 1**.

**Verifico** en las originales: 1 + 2 + 3 = 6; 2 − 2 + 3 = 3; 1 + 4 − 3 = 2.

### Cómo se ve cada caso

| La última fila queda… | Qué significa | Tipo |
|---|---|---|
| 0 0 −7 \| −21 | una sola solución | compatible determinado |
| 0 0 0 \| 0 | una ecuación sobraba: infinitas soluciones | compatible indeterminado |
| 0 0 0 \| 5 | 0 = 5: imposible | incompatible |

## Para qué te sirve

- Es lo que hace la computadora por dentro para resolver sistemas grandes.
- Sirve para calcular inversas, determinantes y para saber si unos vectores son independientes.

## Preguntas de práctica

1. Escribí la matriz ampliada de 2x − y = 5 y x + 3z = 4 y y + z = 1.
2. ¿Qué operación hace un 0 en el lugar del 3, con las filas (1 2 | 5) y (3 4 | 11)?
3. Resolvé ese sistema.
4. Una matriz terminó en (1 2 1 | 4), (0 1 3 | 2) y (0 0 0 | 0). ¿De qué tipo es el sistema? Escribí sus soluciones.
5. Explicá con tus palabras por qué no se puede multiplicar una fila por 0.

---

## Respuestas

1. (2 −1 0 | 5), (1 0 3 | 4) y (0 1 1 | 1). Donde falta una incógnita, va 0.
2. F2 − 3·F1: queda (0 −2 | −4).
3. −2y = −4, y = 2. x + 4 = 5, x = 1.
4. Compatible indeterminado: z puede ser cualquier número. y = 2 − 3z ; x = 4 − 2(2 − 3z) − z = 5z.
5. Porque quedaría 0 = 0: se borra la ecuación y con ella la información. El sistema nuevo tendría más soluciones que el original.
