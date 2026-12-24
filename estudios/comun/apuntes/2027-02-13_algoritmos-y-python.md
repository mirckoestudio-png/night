# Algoritmos y Python: variables, decisiones y repeticiones

- **Carreras:** Algoritmos y Estructuras de Datos (Ciencia de Datos y Desarrollo Web, UNdeC, 1.er cuatrimestre). Sirve para Programación en la LAyGD. Qué lenguaje usa la cátedra está **por confirmar**: acá va Python, y las ideas son las mismas en cualquiera.
- **Fuente:** elaboración propia para Night; los programas se corrieron. Base: tutorial oficial de Python en español, [introducción](https://github.com/python/python-docs-es/blob/3.13/tutorial/introduction.po) y [control de flujo](https://github.com/python/python-docs-es/blob/3.13/tutorial/controlflow.po) (consultados el 2026-12-24; la versión para leer cómodo está en docs.python.org/es/3/tutorial).
- **Fecha:** 2026-12-24
- **Días del plan:** 13 y 19/2

## En palabras simples

Un **algoritmo** es una receta: pasos ordenados, claros, que terminan. Un **programa** es esa receta escrita en un idioma que la computadora entiende.

La computadora hace **exactamente** lo que escribís, no lo que quisiste decir. Con tres ideas se arma casi todo: guardar datos (**variables**), elegir un camino (**if**) y repetir (**while** y **for**).

## Conceptos clave

### Variables y tipos

Una **variable** es una caja con etiqueta. `=` no es "igual": es **guardar**.

| Tipo | Qué guarda | Ejemplo |
|---|---|---|
| `int` | enteros | `minutos = 45` |
| `float` | con decimales (con punto) | `nota = 7.5` |
| `str` | texto, entre comillas | `tema = "SQL"` |
| `bool` | verdadero o falso | `aprobo = True` |

- **Operaciones:** `+ - * /`, `**` (potencia), `//` (cociente entero) y `%` (resto). 17 // 5 da 3 y 17 % 5 da 2.
- **`input()` siempre devuelve texto.** Para hacer cuentas: `int(input("Minutos: "))`.
- **`==` compara; `=` guarda.** Los otros: `!=`, `<`, `<=`, `>`, `>=`. Se combinan con `and`, `or` y `not`: es la lógica que ya viste.

### Decidir

```python
nota = 6
if nota >= 7:
    print("Promociona")
elif nota >= 4:
    print("Regular")
else:
    print("Libre")
```

Python mira de arriba para abajo y entra **en el primero que se cumple**. El espacio al principio de la línea (la **sangría**) dice qué está adentro del `if`. No es decoración. Las notas del ejemplo son inventadas: cada materia fija las suyas.

## Repetir

**`for`: cuando sabés sobre qué repetís.**

```python
total = 0
for minutos in [30, 45, 60]:
    total = total + minutos
print(total)
```

`range(5)` da 0, 1, 2, 3 y 4: arranca en 0 y **no incluye** el 5.

**`while`: cuando repetís mientras se cumpla algo.**

```python
ahorro = 1000
meses = 0
while ahorro < 2000:
    ahorro = ahorro * 1.10
    meses = meses + 1
print(meses)
```

Si la condición nunca deja de cumplirse, es un **bucle infinito**. Algo adentro tiene que cambiar.

- **Contador:** suma 1 en cada vuelta. **Acumulador:** suma un valor en cada vuelta.
- `break` corta el bucle; `continue` pasa a la vuelta siguiente.

## Un ejemplo

**Prueba de escritorio** del `for` de arriba. Es seguir el programa con lápiz, y es la mejor forma de encontrar errores:

| Vuelta | `minutos` | `total` |
|---|---|---|
| antes | | 0 |
| 1 | 30 | 30 |
| 2 | 45 | 75 |
| 3 | 60 | 135 |

Imprime **135**. Es un `SUM` de SQL hecho a mano. El `while` del ahorro imprime **8**: con 10 % mensual, hacen falta 8 meses para duplicar.

## Para qué te sirve

- Automatizar tareas repetidas: renombrar archivos, limpiar planillas, juntar datos.
- Entender qué hace por dentro una consulta o una función de Excel.

## Preguntas de práctica

1. ¿Qué imprime `print(7 // 2, 7 % 2, 7 / 2)`?
2. Si `a = 5`, `b = a` y después `a = 8`, ¿cuánto vale `b`?
3. ¿Qué imprime `for i in range(1, 6): print(i * i)`?
4. Escribí un programa que cuente cuántos números de `[12, 7, 30, 5, 18]` son mayores que 10.
5. Explicá con tus palabras cuándo usás `for` y cuándo `while`.

---

## Respuestas

1. `3 1 3.5`.
2. **5.** `b = a` guardó el valor que `a` tenía en ese momento.
3. 1, 4, 9, 16 y 25, uno por línea. El 6 no entra.
4. Da **3**:

```python
cuantos = 0
for n in [12, 7, 30, 5, 18]:
    if n > 10:
        cuantos = cuantos + 1
print(cuantos)
```

5. `for`, cuando recorro algo que ya tengo (una lista, 10 veces). `while`, cuando no sé cuántas vueltas van a ser: sigo hasta que pase algo.
