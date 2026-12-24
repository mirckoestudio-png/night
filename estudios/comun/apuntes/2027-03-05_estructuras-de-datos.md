# Estructuras de datos: listas, pilas, colas, conjuntos y diccionarios

- **Carreras:** Algoritmos y Estructuras de Datos (Ciencia de Datos y Desarrollo Web, UNdeC).
- **Fuente:** elaboración propia para Night; los programas se corrieron. Base: tutorial oficial de Python en español, ["Estructuras de datos"](https://github.com/python/python-docs-es/blob/3.13/tutorial/datastructures.po) (consultado el 2026-12-24).
- **Fecha:** 2026-12-24
- **Días del plan:** 5/3

## En palabras simples

Una **estructura de datos** es una forma de guardar varias cosas juntas. Elegir bien es como elegir dónde guardar en tu casa: los platos apilados, la ropa en cajones, los contactos en una agenda. Cada una hace **fácil** algo distinto.

## Conceptos clave

| Estructura | Idea | En Python | Para qué |
|---|---|---|---|
| **Lista** | fila numerada, se puede cambiar | `[3, 1, 3]` | guardar en orden |
| **Tupla** | como una lista, pero fija | `(-29.4, -66.8)` | datos que van juntos y no cambian |
| **Conjunto** | sin orden ni repetidos | `{1, 3}` | sacar repetidos, unir, intersecar |
| **Diccionario** | clave → valor | `{"SQL": 90}` | buscar por nombre |
| **Pila** | el último que entra sale primero | una lista con `append` y `pop` | deshacer |
| **Cola** | el primero que entra sale primero | `collections.deque` | turnos |

- **Las posiciones arrancan en 0.** `temas[0]` es el primero y `temas[-1]` el último.
- **Porciones:** `temas[1:3]` trae las posiciones 1 y 2. La 3 no entra.
- **Listas:** `append(x)` agrega al final; `pop()` saca el último; `len(l)` dice cuántos hay; `sorted(l)` devuelve una copia ordenada.
- **Diccionario:** `minutos["SQL"]` da el valor. Si la clave no existe, da error; `minutos.get("SQL", 0)` da 0 en su lugar.
- **Conjuntos:** `a | b` es la unión, `a & b` la intersección y `a - b` la diferencia.
- **Cola con lista: no conviene.** Sacar el primero obliga a correr todos los demás. `deque` está hecha para eso.

### La trampa de las copias

`b = a` con listas **no copia**: son dos etiquetas para la misma caja. Si cambiás `b`, cambia `a`. Para copiar: `b = a.copy()`.

## Un ejemplo

**Minutos por tema, con un diccionario.** Es un `GROUP BY` hecho a mano:

```python
sesiones = [("SQL", 40), ("Excel", 25), ("SQL", 50), ("Lógica", 30)]

minutos = {}
for area, m in sesiones:
    minutos[area] = minutos.get(area, 0) + m

print(minutos)
```

Imprime `{'SQL': 90, 'Excel': 25, 'Lógica': 30}`. En cada vuelta busca cuánto llevaba esa área (0 si es la primera vez) y le suma.

**Una pila y una cola:**

```python
from collections import deque
pila = ["a", "b", "c"]
print(pila.pop())
cola = deque(["a", "b", "c"])
print(cola.popleft())
```

La pila entrega la **c** y la cola, la **a**.

## Para qué te sirve

- Una **tabla** se puede ver como una lista de diccionarios: cada fila es uno. Así llegan los datos de muchas páginas web (formato JSON).
- La **clave primaria** cumple el papel de la clave del diccionario: encontrar algo sin recorrer todo.

## Preguntas de práctica

1. Con `t = ["lógica", "excel", "sql", "python"]`, ¿qué dan `t[1]`, `t[-1]` y `t[1:3]`?
2. ¿Qué estructura usás para: a) el botón deshacer; b) una impresora que recibe trabajos; c) una agenda de teléfonos?
3. ¿Cómo sabés cuántos valores **distintos** hay en `[5, 3, 5, 8, 3]`?
4. ¿Qué imprime? `a = [1, 2]; b = a; b.append(3); print(a)`
5. Explicá con tus palabras por qué buscar en un diccionario es más rápido que buscar en una lista.

---

## Respuestas

1. `"excel"`, `"python"` y `["excel", "sql"]`.
2. a) Pila. b) Cola. c) Diccionario.
3. `len(set([5, 3, 5, 8, 3]))` da **3**. En SQL es `COUNT(DISTINCT …)`.
4. `[1, 2, 3]`: `a` y `b` son la misma lista.
5. En la lista hay que ir mirando uno por uno. En el diccionario, la clave te lleva directo al lugar, como ir a la letra en una agenda en vez de leerla entera.
