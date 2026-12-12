# Ecuaciones: resolver sin romperlas y con software

- **Carreras:** LAyGD, ingreso 2027 (Unidad 2 del cuadernillo, sección 2.3). UNdeC: su ingreso también trabaja ecuaciones (Lógica, clase 3, según el [temario de la UNdeC](../../UNdeC/ingreso/material/2026-12-11_cuadernillos-escuela-ingenieria.md)), si te toca hacerlo. Es base para todas las materias de matemática.
- **Fuente:** elaboración propia para Night. Base: el cuadernillo 2027 de la LAyGD, *Matemática para ingresantes* (Pochulu, Camaño, Galdeano y Zakowicz, UNSL, 2026), [en Drive](https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view), secciones 2.3.1 a 2.3.3, consultado el 2026-12-12. Apoyo: los capítulos de ecuaciones de [Matemática básica para Ingeniería Agronómica y Forestal](https://sedici.unlp.edu.ar/handle/10915/32437) (UNLP).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** semana 7 (del 22 al 28 de enero de 2027). Antes: [del enunciado a la ecuación](2027-01-24_del-enunciado-a-la-ecuacion.md).

## En palabras simples

Una **ecuación** es una igualdad con algo que no sabés. **Resolverla** es encontrar todos los valores que la hacen verdadera: esas son sus **soluciones** (o raíces).

Para resolverla, se la va transformando en otras ecuaciones más simples que tengan **las mismas soluciones**. Las reglas que aprendiste en la secundaria ("lo que está sumando pasa restando") son atajos de tres propiedades. Si sabés las propiedades, no te equivocás con las reglas.

Hay operaciones que **rompen** la ecuación: agregan soluciones falsas o hacen perder alguna verdadera. Por eso, al final, **siempre se verifica**.

El cuadernillo prioriza **plantear** bien el problema. Para resolver las ecuaciones difíciles, usa software (GeoGebra).

## Conceptos clave

- **Miembros:** las dos partes de la ecuación, a cada lado del "=".
- **Conjunto solución:** todas las soluciones juntas. Puede tener una, varias o ninguna.
- **Restricción de la variable:** el problema puede pedir que la incógnita no sea negativa (*q ≥ 0*), o que sea entera.
- **Ecuaciones equivalentes:** las que tienen exactamente las mismas soluciones.
- **Las tres operaciones seguras** (siempre dan una ecuación equivalente):
  1. **sumar o restar lo mismo** en los dos miembros. Es el "pasa restando";
  2. **multiplicar o dividir los dos miembros por el mismo número, que no sea 0**. Es el "pasa dividiendo";
  3. **reemplazar un miembro por algo igual**: por ejemplo, *x(x + 2)* por *x² + 2x*.
- **Una regla inventada que el cuadernillo marca:** en *−3x = 15*, el −3 "pasa dividiendo **con su signo**": *x = 15 ÷ (−3) = −5*. No cambia de signo, porque lo que se hace es dividir los dos miembros por −3.
- **Las tres operaciones peligrosas** (pueden cambiar las soluciones):
  1. **multiplicar por algo que tiene la incógnita**: puede **agregar** soluciones falsas. *x − 1 = 0* tiene solución 1; si multiplico por *x*, queda *x² − x = 0*, que también acepta el 0;
  2. **dividir por algo que tiene la incógnita**: puede **perder** soluciones. *(x − 4)(x − 3) = 0* tiene soluciones 4 y 3; si divido por *(x − 4)*, me queda solo el 3;
  3. **elevar al cuadrado los dos miembros**: puede **agregar** soluciones. *x = 2* pasa a *x² = 4*, que también acepta el −2.
- **Verificar:** reemplazar cada solución en la ecuación **original** y, en un problema, controlar que tenga sentido en el enunciado.

### Los pasos para un problema (los del cuadernillo)

Los pasos 2, 6 y 7 están explicados en [Del enunciado a la ecuación](2027-01-24_del-enunciado-a-la-ecuacion.md).


1. **Comprender:** qué datos hay, qué se pide y cómo se relacionan. Un dibujo ayuda.
2. **Nombrar la incógnita** con una letra y su unidad.
3. **Escribir las otras cantidades** en función de esa letra.
4. **Plantear la igualdad** y controlar que los dos miembros tengan la misma unidad.
5. **Resolver**, a mano o con software.
6. **Descartar** las soluciones que no tienen sentido (negativas, no enteras).
7. **Verificar en el enunciado** y **responder** con palabras y unidades.

## Un ejemplo

**A mano, nombrando cada propiedad:** *5(x − 2) = 3x + 6*
- reemplazo por algo igual (distributiva): *5x − 10 = 3x + 6*;
- resto *3x* en los dos miembros: *2x − 10 = 6*;
- sumo 10 en los dos miembros: *2x = 16*;
- divido los dos miembros por 2: ***x = 8***;
- verifico en la original: *5 · (8 − 2) = 30* y *3 · 8 + 6 = 30*. ✔

**Un problema que pide software:** un grupo alquila una cabaña por $360.000, que pagan en partes iguales. Si fueran 2 personas más, cada una pagaría $15.000 menos. ¿Cuántas personas son?
1. *x*: cantidad de personas del grupo.
2. Cada una paga *360.000 ÷ x*. Con dos más, pagarían *360.000 ÷ (x + 2)*.
3. La diferencia es 15.000: ***360.000 ÷ x − 360.000 ÷ (x + 2) = 15.000***. Unidades: pesos por persona en los dos miembros. ✔
4. Resuelvo con GeoGebra (ver abajo), o a mano: multiplicando por *x(x + 2)* y simplificando queda *x² + 2x − 48 = 0*, y con la resolvente, *x = 6* o *x = −8*.
5. Multipliqué por algo con la incógnita, así que **tengo que verificar**. Además, −8 personas no tiene sentido: lo descarto.
6. Verifico 6: hoy pagan *360.000 ÷ 6 = 60.000* cada una; con 8, *360.000 ÷ 8 = 45.000*; la diferencia es 15.000. ✔
7. **Son 6 personas.**

## Con software

**GeoGebra, vista CAS** (Cálculo Simbólico, se abre desde el menú Vista):
- `Resuelve(360000/x - 360000/(x+2) = 15000)` da *{x = −8, x = 6}*. También sirve `Soluciones(...)`, que da solo los valores.
- **Cuidado con los paréntesis:** *360000/x+2* no es lo mismo que *360000/(x+2)*. En el primero, el 2 se suma después de dividir.
- Recordá: decimales con punto y sin punto de miles.

**Excel** (no está en el cuadernillo, pero sirve): con la fórmula en una celda que depende de otra, **Datos → Análisis de hipótesis → Buscar objetivo** encuentra qué valor hace que la fórmula dé lo que querés. Encuentra **una** solución por vez, en general una cercana al valor del que partís.

## Para qué te sirve

- **En el ingreso:** casi todos los problemas de la Unidad 2 terminan en una ecuación. El cuadernillo valora más el planteo y la verificación que la cuenta.
- **En datos:** "verificar en el original" es una costumbre de trabajo. Después de transformar una tabla, se controla con un caso conocido que el resultado tenga sentido.

**Video que recomienda el cuadernillo** (no lo pude ver: solo sé lo que dice el libro): [qué es una ecuación y cómo se soluciona](https://youtu.be/lDk2UVS4iuw).

## Preguntas de práctica

1. Resolvé *4x + 7 = 2x − 9*, diciendo qué propiedad usás en cada paso, y verificá.
2. Para resolver *−4x = 28*, alguien dice: "el −4 pasa dividiendo y cambiado de signo, así que *x = 7*". ¿Qué está mal? ¿Cuál es la solución?
3. Contestá las dos partes.
   - a) Partiendo de *x = 3*, alguien eleva al cuadrado y llega a *x² = 9*. ¿Tienen las mismas soluciones?
   - b) Para resolver *x(x − 5) = 2x*, alguien divide los dos miembros por *x* y llega a *x = 7*. ¿Perdió alguna solución? ¿Cuál?
4. Un service cobra $12.000 por la visita más $8.500 por hora de trabajo. Una persona pagó $46.000. ¿Cuántas horas trabajaron?
5. Un auto recorre 240 km. Si fuera 20 km/h más rápido, tardaría 1 hora menos.
   - a) Planteá la ecuación (tiempo = distancia ÷ velocidad) y resolvela con GeoGebra o con la resolvente.
   - b) Explicá **por qué** se descarta una de las soluciones y por qué hay que verificar la otra.

---

## Respuestas

1. - Resto *2x* en los dos miembros: *2x + 7 = −9*.
   - Resto 7 en los dos miembros: *2x = −16*.
   - Divido los dos miembros por 2: ***x = −8***.
   - Verifico: *4 · (−8) + 7 = −25* y *2 · (−8) − 9 = −25*. ✔
2. La regla está mal. Lo que se hace es **dividir los dos miembros por −4**, con su signo: *x = 28 ÷ (−4) =* ***−7***. Verificación: *−4 · (−7) = 28*. ✔ Con *x = 7* daría *−28*, que no es 28.
3. a) **No.** *x = 3* tiene una sola solución, pero *x² = 9* tiene dos: 3 y −3. Elevar al cuadrado agregó el −3.
   b) **Sí, perdió el 0.** Al dividir por *x* se supone que *x* no es 0. Bien hecho: *x² − 5x − 2x = 0* → *x(x − 7) = 0* → *x = 0* o *x = 7*. Las dos verifican: *0 · (−5) = 0 = 2 · 0* y *7 · 2 = 14 = 2 · 7*.
4. *12.000 + 8.500h = 46.000* → *8.500h = 34.000* → *h = 4*. Trabajaron **4 horas**. Verificación: 12.000 + 34.000 = 46.000. ✔
5. a) Con *v* la velocidad en km/h: ***240 ÷ v − 240 ÷ (v + 20) = 1***. En GeoGebra: `Resuelve(240/v - 240/(v+20) = 1, v)`. A mano: multiplicando por *v(v + 20)* queda *v² + 20v − 4.800 = 0*, y con la resolvente, *v = 60* o *v = −80*.
   b) **−80 se descarta** porque una velocidad negativa no tiene sentido en el problema. **60 hay que verificarla** porque, para llegar a la ecuación de segundo grado, se multiplicó por algo con la incógnita, y eso puede meter soluciones falsas. Verificación: a 60 km/h tarda *240 ÷ 60 = 4* horas, y a 80 km/h, *240 ÷ 80 = 3* horas: una hora menos. ✔ **Va a 60 km/h.**
