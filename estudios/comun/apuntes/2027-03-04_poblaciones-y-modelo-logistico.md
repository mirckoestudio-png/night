# Poblaciones: crecimiento exponencial y modelo logístico

- **Carreras:** Cálculo I (LAyGD, unidad 1: modelos funcionales).
- **Fuente:** elaboración propia para Night. Base: [Cálculo, OpenStax (en español, CC BY-NC-SA 4.0)](https://github.com/openstax/osbooks-calculo-bundle), volumen 2, "La ecuación logística", y [Precálculo, OpenStax (en español, CC BY 4.0)](https://github.com/openstax/osbooks-precalculo), "Modelos exponenciales y logarítmicos".
- **Fecha:** 2026-12-24
- **Días del plan:** 4/3. Antes: [modelos exponenciales](../../LAyGD/ingreso/apuntes/2027-01-15_modelos-exponenciales.md).

## En palabras simples

El modelo exponencial dice que cuanto más hay, más rápido crece. Pero **nada crece para siempre**: se acaba el espacio, la comida o la gente a la que le falta enterarse.

El modelo **logístico** agrega ese techo. Al principio parece exponencial, después se frena y al final se queda casi quieto. Su gráfico es una **S** estirada.

## Conceptos clave

- **Exponencial:** P(t) = P₀ · eʳᵗ. P₀ es la población inicial y r la tasa de crecimiento continua.
- **e ≈ 2,718:** un número irracional que aparece cuando el crecimiento es continuo.
- **De tasa anual a r:** si crece un 5 % por año, eʳ = 1,05, así que r = ln(1,05) ≈ 0,0488.
- **Logaritmo natural, ln:** deshace a e. Pregunta "¿a qué exponente?". Sirve para despejar el tiempo.
- **Tiempo de duplicación:** ln(2) ÷ r. No depende de cuánto haya al principio.
- **Logístico:** P(t) = K ÷ (1 + A · e⁻ʳᵗ), con A = (K − P₀) ÷ P₀.
- **K, la capacidad de carga:** el máximo que el ambiente puede sostener. Es el techo.
- **Dónde crece más rápido:** cuando la población llega a **K/2**, la mitad del techo. Ahí la S cambia de "cada vez más rápido" a "cada vez más lento".

## Un ejemplo

**Un rumor en una escuela** de 1.000 personas. Empiezan 10 y r = 0,8 por día.

A = (1.000 − 10) ÷ 10 = 99.

| Día | Exponencial: 10 · e^(0,8t) | Logístico: 1.000 ÷ (1 + 99 · e^(−0,8t)) |
|---|---|---|
| 0 | 10 | 10 |
| 2 | 50 | 48 |
| 4 | 245 | 199 |
| 6 | 1.215 | 551 |
| 8 | 6.018 | 859 |
| 10 | 29.810 | 968 |

Los primeros días son casi iguales. El día 6, el exponencial ya dice que saben 1.215 personas **en una escuela de 1.000**. Ahí se ve que el modelo dejó de servir.

## Para qué te sirve

- **Elegir modelos con criterio:** los datos del principio no alcanzan para distinguir uno de otro. Hay que pensar si existe un techo.
- La curva logística vuelve en Ciencia de Datos: la **regresión logística** la usa para estimar probabilidades, que tienen techo en 1.

## Preguntas de práctica

1. Una población crece con r = 0,02 por año. ¿En cuánto se duplica?
2. ¿Exponencial o logístico? a) usuarios de una app en su primer mes; b) la misma app cuando ya la tiene casi todo el país.
3. Con K = 500, ¿con qué población crece más rápido el modelo logístico?
4. Con K = 500, P₀ = 50 y r = 0,5, escribí la fórmula y calculá P(4).
5. Explicá con tus palabras por qué es peligroso proyectar a 10 años con un modelo exponencial.

---

## Respuestas

1. ln(2) ÷ 0,02 ≈ **34,7 años**.
2. a) El exponencial puede servir. b) Logístico: ya no queda casi a quién sumar.
3. Con **250**, la mitad de K.
4. A = 450 ÷ 50 = 9. P(t) = 500 ÷ (1 + 9 · e^(−0,5t)). P(4) = 500 ÷ (1 + 9 · 0,1353) ≈ **225**.
5. Porque supone que nada lo frena. Un error chico en la tasa se multiplica cada año, y los límites que hoy no se notan (espacio, plata, gente) aparecen después.
