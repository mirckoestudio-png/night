# Funciones y recursividad

- **Carreras:** Algoritmos y Estructuras de Datos (Ciencia de Datos y Desarrollo Web, UNdeC).
- **Fuente:** elaboración propia para Night; los programas se corrieron. Base: tutorial oficial de Python en español, ["Definir funciones"](https://github.com/python/python-docs-es/blob/3.13/tutorial/controlflow.po) (consultado el 2026-12-24). La parte de recursividad es resumen propio.
- **Fecha:** 2026-12-24
- **Días del plan:** 26/2. Antes: [variables, decisiones y repeticiones](2027-02-13_algoritmos-y-python.md).

## En palabras simples

Una **función** es una máquina con nombre: le das algo, hace su trabajo y te devuelve algo. La escribís una vez y la usás mil. Es la misma idea que `=PROMEDIO()` en Excel, pero hecha por vos.

La **recursividad** es una función que **se llama a sí misma** con un problema más chico, como las muñecas rusas: abrís una y hay otra igual, más chica, hasta que llegás a la que no se abre.

## Conceptos clave

```python
def promedio(notas):
    """Devuelve el promedio de una lista de notas."""
    return sum(notas) / len(notas)

print(promedio([6, 8, 10]))
```

- **`def`** la define. No hace nada hasta que la **llamás**.
- **Parámetro:** el nombre que usa la función adentro (`notas`). **Argumento:** lo que le pasás (`[6, 8, 10]`).
- **`return` devuelve; `print` solo muestra.** Si una función imprime pero no devuelve, no podés usar el resultado en otra cuenta: te da `None`.
- **Valor por defecto:** `def saludar(nombre, saludo="Hola"):`. Si no lo pasás, usa ese.
- **Variable local:** la que nace adentro de la función desaparece cuando termina. Afuera no existe.
- **Una función, una tarea.** Si para explicarla decís "hace esto **y** esto otro", partila en dos.

### Recursividad

Siempre tiene dos partes:

1. **Caso base:** el que se contesta sin volver a llamarse. Es el freno.
2. **Caso recursivo:** se llama a sí misma con algo **más chico**, acercándose al caso base.

```python
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
```

Sin caso base se llama para siempre, y Python corta con el error `RecursionError`.

## Un ejemplo

**`factorial(4)`, llamada por llamada:**

1. factorial(4) = 4 · factorial(3) — queda esperando
2. factorial(3) = 3 · factorial(2) — queda esperando
3. factorial(2) = 2 · factorial(1) — queda esperando
4. factorial(1) = 1 · factorial(0) — queda esperando
5. factorial(0) = **1**, el caso base

Y ahora vuelve: 1 → 1 → 2 → 6 → **24**. Lo último que se llamó es lo primero que termina: es una **pila**.

## Para qué te sirve

- **No repetir código:** si hay un error, lo arreglás en un solo lugar.
- **Recursividad:** recorrer carpetas dentro de carpetas, o un árbol de categorías. En SQL existe `WITH RECURSIVE` para lo mismo.

## Preguntas de práctica

1. ¿Qué diferencia hay entre `return` y `print`?
2. Escribí `es_par(n)`, que devuelva `True` o `False`.
3. ¿Qué está mal? `def cuenta(n): return n + cuenta(n - 1)`
4. Escribí una función recursiva que sume los números de 1 a n. ¿Cuánto da para 5?
5. Explicá con tus palabras qué es el caso base, sin usar las palabras "función" ni "recursiva".

---

## Respuestas

1. `return` le entrega el resultado a quien llamó, y se puede seguir usando. `print` solo lo escribe en la pantalla.
2. `def es_par(n): return n % 2 == 0`
3. No tiene caso base: nunca frena.
4. Da **15**:

```python
def suma(n):
    if n == 0:
        return 0
    return n + suma(n - 1)
```

5. Es el problema tan chico que ya sé la respuesta sin hacer nada. Como la última muñeca rusa: no se abre, y ahí se deja de buscar.
