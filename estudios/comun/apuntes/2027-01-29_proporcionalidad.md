# Proporcionalidad: directa, inversa, compuesta y porcentajes

- **Carreras:** LAyGD, ingreso 2027 (Unidad 2 del cuadernillo, sección 2.4). UNdeC: los porcentajes aparecen en el módulo Lógica de su ingreso (clase 2, razonamiento numérico, según el [temario de la UNdeC](../../UNdeC/ingreso/material/2026-12-11_cuadernillos-escuela-ingenieria.md)), si te toca hacerlo. Sirve en todas partes.
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), secciones 2.4.1 a 2.4.3, consultado el 2026-12-12. Lo de puntos porcentuales no está en el cuadernillo: lo agrego porque en datos aparece todo el tiempo.
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 8 (del 29 de enero al 4 de febrero de 2027). Antes: [ecuaciones](2027-01-26_ecuaciones.md) y, de la Unidad 1, [modelos lineales](../../LAyGD/ingreso/apuntes/2027-01-09_modelos-lineales.md).

## En palabras simples

Dos cantidades son **directamente proporcionales** cuando, si una se duplica, la otra también se duplica; y si una se reduce a la mitad, la otra también. Ejemplo: kilos de yerba y lo que pagás.

Son **inversamente proporcionales** cuando, si una se duplica, la otra se reduce a la mitad. Ejemplo: cuántas canillas llenan una pileta y cuánto tardan.

La "regla de tres" que aprendiste en la primaria es un atajo para estos dos casos. El cuadernillo pide entender **por qué funciona**, no aplicarla como receta: si la usás en una situación que no es proporcional, da cualquier cosa.

## Conceptos clave

- **Razón:** el cociente entre dos cantidades. Por ejemplo, 15 pesos ÷ 5 kg = 3 pesos por kilo.
- **Proporción:** una igualdad entre dos razones. Si 5 kg cuestan $15, ¿cuánto cuestan 7 kg? *x ÷ 15 = 7 ÷ 5*, así que *x = 21*.
- **Proporcionalidad directa:** "a doble, doble; a mitad, mitad".
  - **El cociente es siempre el mismo:** *y ÷ x = k*. Esa *k* se llama **constante de proporcionalidad**;
  - entonces ***y = k · x***. Es una función **lineal que pasa por el origen** (con *b* = 0).
- **Proporcionalidad inversa:** "a doble, mitad; a triple, tercera parte".
  - **El producto es siempre el mismo:** *x · y = k*;
  - entonces ***y = k ÷ x***. **No es lineal**: su gráfico es una curva (una hipérbola).
- **Cómo saber cuál es:** fijá todo lo demás y preguntate: "si esta se duplica, ¿la otra se duplica o se reduce a la mitad?".
- **Trampa: "más y más" no siempre es proporcional.** En un taxi, más kilómetros cuestan más, pero 4 km no cuestan el doble que 2 km, porque hay una bajada de bandera. Es lineal, pero no proporcional: *b* no es 0. Ahí la regla de tres **no sirve**.
- **Proporcionalidad compuesta:** hay tres o más cantidades. Se compara la incógnita con **cada una de las otras por separado**, dejando las demás fijas, y se multiplican las razones. Las directas se ponen "derechas" (nuevo ÷ viejo) y las inversas "dadas vuelta" (viejo ÷ nuevo).
- **Porcentajes:** el *r* % de *A* es *A · r ÷ 100*. Es una proporcionalidad directa con constante *r* ÷ 100.
- **Aumentos y descuentos seguidos no se cancelan:** subir 20 % y después bajar 20 % no te deja donde estabas, porque cada porcentaje se calcula sobre un número distinto.
- **Puntos porcentuales** (extra): si el desempleo pasa del 25 % al 30 %, subió **5 puntos porcentuales**, pero aumentó un **20 %**, porque 5 es el 20 % de 25. No son lo mismo, y en los informes de datos se confunden mucho.

## Un ejemplo

**Directa:** 3 kg de yerba cuestan $13.500. ¿Cuánto cuestan 5 kg?
- ¿Es directa? A doble de kilos, doble de precio: sí.
- Constante: *k = 13.500 ÷ 3 = 4.500* pesos por kilo.
- *5 · 4.500 =* **$22.500**. La regla de tres da lo mismo: *x = 5 · 13.500 ÷ 3*.

**Inversa:** con 2 canillas iguales, una pileta se llena en 12 horas. ¿Cuánto tarda con 3?
- ¿Es inversa? A doble de canillas, mitad de tiempo: sí.
- Producto constante: *2 · 12 = 24*.
- *3 · x = 24* → *x =* **8 horas**.

**Compuesta:** 6 personas imprimen 1.800 folletos en 4 horas. ¿Cuántas horas tardan 4 personas en imprimir 2.400 folletos?
1. Horas y personas (con los folletos fijos): menos personas, más horas. **Inversa** → razón *6 ÷ 4*.
2. Horas y folletos (con las personas fijas): más folletos, más horas. **Directa** → razón *2.400 ÷ 1.800*.
3. *x = 4 · (6 ÷ 4) · (2.400 ÷ 1.800) = 4 · 1,5 · 1,333… =* **8 horas**.

**Control de sentido:** son menos personas y más folletos, así que tenía que tardar más que 4 horas. ✔

## Para qué te sirve

- **En el ingreso:** la sección 2.4 entera, y muchos problemas de la Unidad 1 esconden una proporcionalidad.
- **En datos:** porcentajes, tasas ("por cada 1.000 habitantes"), escalas y conversiones de unidades son proporcionalidad directa. La diferencia entre porcentaje y puntos porcentuales vuelve en estadística y en cualquier informe.
- **En Excel:** una columna "porcentaje del total" es =B2/SUMA($B$2:$B$10), una razón con el total fijo.

**Videos que recomienda el cuadernillo** (no los pude ver: solo sé lo que dice el libro):
- [qué es una razón](https://youtu.be/pGWF7tbHx9k);
- [qué es una proporción](https://youtu.be/0jUM-p1QyOE);
- [un problema de razones y proporciones](https://youtu.be/jboHWe4_6D8);
- [cómo identificar si es directa o inversa](https://youtu.be/OyEcoAV3oFY);
- [proporcionalidad compuesta](https://youtu.be/oWDzbIp7x_M).

## Preguntas de práctica

1. ¿Directa, inversa o ninguna? Justificá con "a doble…".
   - a) cantidad de entradas que comprás y precio total (todas al mismo precio);
   - b) velocidad de un auto y tiempo que tarda en hacer el mismo recorrido;
   - c) edad de una persona y su altura;
   - d) kilómetros recorridos en taxi y precio, con bajada de bandera.
2. Una impresora hace 45 páginas en 3 minutos. ¿Cuánto tarda en hacer 120?
3. Con la comida que llevan, 20 personas pueden acampar 6 días. Si se suman 4 personas más, ¿para cuántos días alcanza?
4. 8 máquinas iguales fabrican 1.200 piezas en 5 días. ¿Cuántas piezas fabrican 10 máquinas en 6 días?
5. Un producto de $100 sube un 20 % y después baja un 20 %. ¿Vuelve a costar $100? Explicá con tus palabras **por qué**.

---

## Respuestas

1. a) **Directa:** a doble de entradas, doble de precio.
   b) **Inversa:** a doble de velocidad, mitad de tiempo.
   c) **Ninguna:** a doble de edad no hay doble de altura (ni mitad). Una persona de 40 años no mide el doble que a los 20.
   d) **Ninguna:** a más kilómetros, más precio, pero no el doble. Con $1.500 de bajada y $800 por km, 2 km cuestan $3.100 y 4 km, $4.700. Es lineal, no proporcional.
2. Directa: 45 ÷ 3 = 15 páginas por minuto. *120 ÷ 15 =* **8 minutos**.
3. Inversa: el producto es *20 · 6 = 120* "días-persona". Con 24 personas: *24 · x = 120* → *x =* **5 días**.
4. Las dos son directas (más máquinas, más piezas; más días, más piezas): *1.200 · (10 ÷ 8) · (6 ÷ 5) = 1.200 · 1,25 · 1,2 =* **1.800 piezas**.
5. **No:** queda en **$96**. Sube a *100 · 1,2 = 120*, y el 20 % de descuento se calcula sobre 120, o sea, $24: *120 − 24 = 96*. El aumento fue el 20 % de 100 y el descuento, el 20 % de 120, que es más plata. Por eso no se cancelan. En una sola cuenta: *100 · 1,2 · 0,8 = 96*.
