# Combinatoria y relaciones: contar sin enumerar

- **Carreras:** Introducción al Álgebra (LAyGD, unidad 2). Sirve para probabilidad en las tres carreras.
- **Fuente:** elaboración propia para Night. Base: [Precálculo, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-precalculo), "Principios de conteo" y "Teorema del binomio". Los temas salen del programa 2025 de Introducción al Álgebra. Lo de relaciones es un resumen propio, sin fuente externa consultada: contrastalo con el material de la cátedra.
- **Fecha:** 2026-12-24
- **Días del plan:** 11 y 12/2

## En palabras simples

La combinatoria responde "¿de cuántas maneras se puede…?" **sin hacer la lista**. Casi todo se decide con dos preguntas: **¿importa el orden?** y **¿se puede repetir?**

## Conceptos clave

- **Principio de multiplicación:** si elegís una cosa **y después** otra, se multiplica. 3 remeras y 4 pantalones: 12 conjuntos.
- **Principio de adición:** si elegís una cosa **o** la otra (no las dos), se suma. 3 postres o 4 frutas: 7 opciones.
- **Factorial:** n! = n · (n − 1) · … · 2 · 1. Es de cuántas maneras se ordenan n cosas. 4! = 24. Por acuerdo, 0! = 1.

### Cuando el orden importa

- **Permutaciones de n:** ordenar todo: n!
- **Permutaciones de r entre n** (también llamadas **variaciones** o arreglos): P(n, r) = n! ÷ (n − r)!. Oro, plata y bronce entre 8 personas: 8 · 7 · 6 = 336.
- **Con repetición:** nʳ. Un PIN de 4 cifras: 10⁴ = 10.000.
- **Con elementos iguales:** se divide por el factorial de cada grupo repetido. Las letras de ANA: 3! ÷ 2! = 3.

### Cuando el orden no importa

- **Combinaciones:** C(n, r) = n! ÷ (r! · (n − r)!). Se divide por r! porque cada grupo se contó una vez por cada orden posible.
- Elegir 3 personas entre 8 para un grupo: 336 ÷ 6 = **56**.
- **Simetría:** C(8, 3) = C(8, 5). Elegir quiénes van es lo mismo que elegir quiénes se quedan.

### Triángulo de Pascal y binomio de Newton

```
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
```

Cada número es la suma de los dos de arriba. La fila n da los coeficientes de (a + b)ⁿ:

(a + b)³ = a³ + 3a²b + 3ab² + b³

El coeficiente de cada término es C(n, k): de cuántas maneras elegís de qué paréntesis sale la b.

### Relaciones

Una **relación** es un conjunto de pares (a; b): quién se vincula con quién. Sobre un mismo conjunto, puede ser:

- **reflexiva:** cada elemento se relaciona consigo mismo;
- **simétrica:** si a se relaciona con b, b se relaciona con a;
- **transitiva:** si a va con b y b con c, entonces a va con c.

Si cumple las tres, es de **equivalencia** y parte el conjunto en grupos: "tener la misma edad que". Una **función** es una relación donde a cada entrada le toca una sola salida.

## Un ejemplo

**Un curso de 10 personas.**

1. ¿De cuántas maneras se elige presidencia y secretaría? Importa el orden: 10 · 9 = **90**.
2. ¿Y dos delegados iguales? No importa: C(10, 2) = 90 ÷ 2 = **45**.
3. ¿Y un grupo de 4 que incluya a Ana? Ana ya está: elijo 3 entre 9: C(9, 3) = **84**.

## Para qué te sirve

- **Probabilidad:** contar casos favorables y posibles.
- **Bases de datos:** una tabla de muchos a muchos es una relación, y un `GROUP BY` parte las filas en clases de equivalencia.
- **Cuidado con los productos:** un JOIN sin condición multiplica las filas de las dos tablas.

## Preguntas de práctica

1. ¿Cuántas claves de 3 letras se arman con A, B, C, D y E: a) si se pueden repetir; b) si no?
2. ¿De cuántas maneras se ordenan las letras de CASA?
3. Hay 6 preguntas y elegís 4 para responder. ¿Cuántas elecciones hay?
4. Desarrollá (x + 2)³.
5. Explicá con tus palabras por qué C(n, r) siempre es menor o igual que P(n, r).

---

## Respuestas

1. a) 5³ = 125. b) 5 · 4 · 3 = 60.
2. **12.** 4! ÷ 2! porque la A está dos veces.
3. C(6, 4) = 15.
4. x³ + 3 · x² · 2 + 3 · x · 4 + 8 = **x³ + 6x² + 12x + 8**.
5. Porque en las permutaciones cada grupo aparece repetido, una vez por cada orden (r! veces). Las combinaciones cuentan cada grupo una sola vez. Son iguales solo si r es 0 o 1.
