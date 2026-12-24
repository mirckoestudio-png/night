# Variables aleatorias: valor esperado, binomial y normal

- **Carreras:** Probabilidad y Estadística (Ciencia de Datos, UNdeC) y Probabilidad Aplicada (LAyGD, 2.º año).
- **Fuente:** elaboración propia para Night. Base: [Introducción a la estadística, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-introduccion-estadistica), capítulos 4 y 6 ("Media o valor esperado y desviación típica", "Distribución binomial", "La distribución normal estándar" y "Uso de la distribución normal").
- **Fecha:** 2026-12-24
- **Días del plan:** 20 y 27/2. Antes: [probabilidad básica](2027-02-01_probabilidad-basica.md).

## En palabras simples

Una **variable aleatoria** le pone un número al resultado de algo que no podés anticipar: "cuántas caras salen", "cuánto gano en la rifa", "cuánto mide alguien al azar".

Lo que interesa es el conjunto: qué valores puede tomar y **con qué probabilidad**. Eso es su **distribución**.

## Conceptos clave

- **Discreta:** se **cuenta** (0, 1, 2 hijos). **Continua:** se **mide** (altura, tiempo).
- **Distribución de probabilidad:** cada probabilidad está entre 0 y 1, y **todas suman 1**.
- **Valor esperado, E(X) o μ:** el promedio **a la larga**. Cada valor por su probabilidad, y se suma. No hace falta que sea un valor posible: el de un dado es 3,5.
- **Desviación estándar, σ:** cuánto se aparta, típicamente, de ese promedio.

### La binomial

Cuenta **cuántos aciertos hay en n intentos**. Vale si:

1. el número de intentos n es fijo;
2. cada intento tiene dos resultados: acierto o no;
3. la probabilidad p es siempre la misma;
4. los intentos son independientes.

**P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ**, con media μ = n · p y desviación σ = √(n · p · (1 − p)).

C(n, k) cuenta **en qué orden** pudieron salir los aciertos.

## La distribución normal

Es la campana: simétrica, con la mayoría cerca de la media y pocos en las puntas. Aparece cuando muchas causas chicas se suman.

- **La queda definida por dos números:** μ (dónde está el centro) y σ (qué tan ancha es).
- **La probabilidad es un área.** La probabilidad de un valor exacto es 0: se pregunta por **intervalos**.
- **Regla 68-95-99,7:** entre μ ± 1σ cae cerca del 68 %; entre μ ± 2σ, el 95 %; entre μ ± 3σ, el 99,7 %.
- **Puntaje z = (x − μ) ÷ σ:** a cuántos desvíos de la media está un valor. Sirve para **comparar cosas de escalas distintas**.
- **En Excel:** `=DISTR.NORM.N(x; media; desv; VERDADERO)` da la probabilidad de ser **menor o igual** que x.

## Un ejemplo

**La rifa.** Se venden 100 números a $1.000. Hay un premio de $50.000 y dos de $10.000.

E(premio) = 50.000 · 1/100 + 10.000 · 2/100 = 500 + 200 = $700. Menos los $1.000 que pagaste: **−$300**. Una rifa sola la podés ganar, pero jugando siempre perdés $300 en promedio por número.

**Contestar al azar.** 5 preguntas con 4 opciones cada una. ¿Probabilidad de acertar justo 3?

C(5, 3) · 0,25³ · 0,75² = 10 · 0,015625 · 0,5625 ≈ **0,088**. Se esperan 5 · 0,25 = 1,25 aciertos.

**Dos exámenes.** Sacaste 7 en uno con media 6 y desvío 1, y 80 en otro con media 70 y desvío 20. Los z: (7 − 6)/1 = **1** y (80 − 70)/20 = **0,5**. Te fue mejor, comparado con el grupo, en el primero.

## Para qué te sirve

- **Decidir con riesgo:** seguros, juegos, inversiones.
- **Detectar valores raros:** algo a más de 3 desvíos merece una mirada.

## Preguntas de práctica

1. ¿Discreta o continua? a) mails por día; b) tiempo de un viaje; c) materias aprobadas.
2. Un juego paga $600 si sale 6 en un dado y nada si no. Jugar cuesta $120. ¿Conviene?
3. Tirás 4 veces una moneda. ¿Probabilidad de exactamente 2 caras?
4. Las alturas de un grupo tienen media 170 cm y desvío 8. ¿Entre qué valores está cerca del 95 %?
5. Explicá con tus palabras por qué "el valor esperado de un dado es 3,5" no es un error, aunque el dado no tenga 3,5.

---

## Respuestas

1. a) y c) discretas; b) continua.
2. No: E = 600/6 − 120 = 100 − 120 = **−$20** por jugada.
3. C(4, 2) · (1/2)⁴ = 6/16 = **0,375**. No es la mitad.
4. 170 ± 16: entre **154 y 186** cm.
5. Porque no dice qué va a salir en un tiro. Dice a qué número se acerca el promedio si tirás muchísimas veces.
