# Razonamiento y acertijos: figuras, cuadros numéricos y problemas de ingenio

- **Carreras:** ingreso de la UNdeC, Lógica (clases 2 y 4).
- **Fuente:** elaboración propia para Night. Base: [cuadernillo de Lógica del ingreso, Escuela de Ingeniería de la UNdeC](https://drive.google.com/file/d/167SxUCRNyFJwFHTAEHCaSY_5nGGnBUKq/view), clases 2 y 4. Los tres acertijos son del cuadernillo, que no trae las soluciones: las resolví yo y las comprobé con un programa.
- **Fecha:** 2026-12-24
- **Días del plan:** 8 y 9/1

## En palabras simples

En estos ejercicios no gana quien sabe más cuentas, sino quien **mira con orden**. La idea es siempre la misma: encontrar qué cambia, qué queda igual y cuál es la regla.

En los acertijos, lo que ayuda es escribir cada **estado** (cómo está todo ahora) y cada **movimiento** (qué puedo hacer desde acá).

## Conceptos clave

### Figuras

Preguntate de a una cosa por vez: ¿**gira**? (¿cuántos grados y para qué lado?), ¿cambia la **cantidad**?, ¿cambia el **relleno**?, ¿cambia la **posición**? En una matriz de figuras, mirá primero las filas y después las columnas: cada una suele tener su propia regla.

### Cuadros numéricos

Dos números de cada fila (o columna) dan el tercero con una operación. Probá suma, resta, producto y división en la primera fila, y **confirmá la regla en otra** antes de contestar.

### Porcentajes con trampa

"El 32 % eran hombres y había 51 mujeres." Las 51 mujeres **no** son el 32 %: son el **resto**, el 68 %. Total: 51 ÷ 0,68 = 75 personas, y los hombres son 75 − 51 = **24**.

### Contar bordes

Un campo triangular tiene un árbol en cada vértice y 5 en cada lado (contando los vértices). No son 15: cada vértice está en dos lados y lo contaste dos veces. Son 3 · 5 − 3 = **12**.

## Acertijos

### Un ejemplo: cruzar el lago

Un bote carga hasta 100 kg. Carlos pesa 100, Francisco 52, Juan 46 y Pablo 49. Pablo no sabe remar. ¿Cómo cruzan los cuatro?

**La clave:** el bote tiene que volver, y alguien que sabe remar tiene que traerlo. Así que Carlos cruza solo, y del otro lado ya tiene que haber alguien que devuelva el bote.

1. Cruzan **Francisco y Juan** (98 kg).
2. Vuelve **Juan**.
3. Cruza **Carlos** solo (100 kg).
4. Vuelve **Francisco**, que estaba del otro lado.
5. Cruzan **Francisco y Juan** otra vez (98 kg).
6. Vuelve **Juan** a buscar a Pablo.
7. Cruzan **Juan y Pablo** (95 kg).

### Los bidones: medir 4 con uno de 5 y uno de 3

| Paso | Bidón de 5 | Bidón de 3 |
|---|---|---|
| Lleno el de 5 | 5 | 0 |
| Paso del de 5 al de 3 | 2 | 3 |
| Vacío el de 3 | 2 | 0 |
| Paso los 2 al de 3 | 0 | 2 |
| Lleno el de 5 | 5 | 2 |
| Completo el de 3 (le falta 1) | **4** | 3 |

### El triángulo mágico

Ubicá del 1 al 6 en un triángulo, tres por lado, para que cada lado sume 11.

**La clave:** los vértices se cuentan dos veces. Los tres lados suman 33, y del 1 al 6 suman 21. La diferencia, 12, es lo que suman los **tres vértices**. Una opción es **2, 4 y 6** en los vértices. Entre 2 y 4 va el 5; entre 4 y 6, el 1; entre 6 y 2, el 3.

## Para qué te sirve

- **Programar:** "estados y movimientos" es como piensa un programa que busca un camino.
- **Leer datos:** la trampa del porcentaje (¿porcentaje **de qué**?) aparece en noticias e informes todo el tiempo.

## Preguntas de práctica

1. En un cuadro, las filas son 8, 3, 5 / 9, 2, 7 / 6, 4, ?. ¿Qué número falta?
2. En un curso, el 40 % trabaja y 27 no trabajan. ¿Cuántas personas hay?
3. Cinco personas en ronda (A, B, C, D, E) cuentan para atrás desde 53: A dice 53, B 52… ¿Quién dice el 1?
4. Con los mismos bidones de 5 y 3, ¿cómo medís exactamente 1 litro?
5. Explicá con tus palabras por qué, en el acertijo del lago, no se puede empezar cruzando a Carlos.

---

## Respuestas

1. **2.** El primero menos el segundo da el tercero: 8 − 3 = 5; 9 − 2 = 7; 6 − 4 = 2.
2. **45.** 27 es el 60 %: 27 ÷ 0,6 = 45.
3. **C.** Del 53 al 1 hay 53 números. 53 ÷ 5 da 10 rondas completas y sobran 3: el tercero, C.
4. Lleno el de 3 y lo paso al de 5. Lleno otra vez el de 3 y completo el de 5, que necesita 2. En el de 3 queda **1**.
5. Como pesa 100, cruza solo. Del otro lado no hay nadie más que traiga el bote, así que tendría que volver él y no se avanzó nada.
