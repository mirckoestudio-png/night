# Excel: BUSCARX, SUMAR.SI.CONJUNTO y CONTAR.SI.CONJUNTO

- **Carreras:** las tres. LAyGD: Excel se usa en el ingreso y en las materias de estadística. Son el puente entre Excel y las bases de datos.
- **Fuente:** elaboración propia para Night, a partir del plan (semana 2). Ayuda oficial de Microsoft (consultada el 2026-12-12): [Función BUSCARX](https://support.microsoft.com/es-es/Excel/functions/xlookup-function) y [Sumar valores con varias condiciones](https://support.microsoft.com/es-es/excel/sum-values-based-on-multiple-conditions).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** 21 (Excel III) y 23 de diciembre (Excel IV)

## En palabras simples

**BUSCARX** busca un dato en una columna y te trae lo que está en la misma fila de otra columna. Es como buscar un DNI en una lista y leer el nombre que está al lado. Sirve para conectar dos tablas usando un código, que es justo lo que hace una clave foránea.

**SUMAR.SI.CONJUNTO** suma solo las filas que cumplen una o varias condiciones: "sumá los minutos de las sesiones de Lógica". **CONTAR.SI.CONJUNTO** hace lo mismo, pero cuenta filas en vez de sumar.

## Conceptos clave

- **BUSCARX(valor_buscado; matriz_buscada; matriz_devuelta; [si_no_se_encuentra])** (son los nombres que muestra Excel): busca el valor en la columna `matriz_buscada` y devuelve el dato de la misma fila en la columna `matriz_devuelta`. Por defecto busca la coincidencia **exacta**.
- **#N/D:** el error que aparece cuando BUSCARX no encuentra el valor. Con el 4.º argumento lo reemplazás por un texto, por ejemplo "No existe".
- **Versiones:** BUSCARX está en Excel 2021 o más nuevo, Microsoft 365, Excel para la web y Google Sheets. En Excel 2016 y 2019 no existe; ahí se usa **BUSCARV(valor; tabla; número_de_columna; FALSO)**, que solo busca en la primera columna de la tabla y trae datos de las columnas de su derecha. El FALSO del final es obligatorio para buscar exacto: si lo olvidás, BUSCARV busca "aproximado" y puede traer un dato equivocado sin avisar.
- **SUMAR.SI.CONJUNTO(qué_sumar; rango1; condición1; rango2; condición2; …)**: el rango que se suma va **primero**. (En SUMAR.SI, la de una sola condición, va al final: así es fácil confundirse.) Después van parejas de rango y condición, y se tienen que cumplir todas (es un Y).
- **CONTAR.SI.CONJUNTO(rango1; condición1; rango2; condición2; …)**: igual, sin el rango para sumar.
- **Condiciones:** van entre comillas: "Lógica", ">=60", "<>Excel" (distinto de Excel). Para usar una celda: ">="&F1. Para fechas: ">="&FECHA(2026;12;14).
- **Rangos del mismo tamaño:** todos los rangos tienen que tener la misma cantidad de filas. Si no, aparece #¡VALOR!.

## Un ejemplo

Hoja **Materias**:

| | A | B |
|---|---|---|
| 1 | codigo | nombre |
| 2 | ALG | Introducción al Álgebra |
| 3 | CAL | Cálculo I |
| 4 | SQL | Laboratorio de Datos |

Hoja **Sesiones**:

| | A | B | C | D |
|---|---|---|---|---|
| 1 | fecha | codigo | minutos | materia |
| 2 | 2026-12-21 | ALG | 45 | =BUSCARX(B2;Materias!A:A;Materias!B:B;"No existe") |
| 3 | 2026-12-22 | SQL | 60 | (la misma fórmula, copiada) |
| 4 | 2026-12-23 | ALG | 30 | (la misma fórmula, copiada) |

1. D2 busca "ALG" en la columna A de Materias y devuelve "Introducción al Álgebra". Si en B2 hubiera "XYZ", diría "No existe".
2. Minutos de Álgebra: =SUMAR.SI.CONJUNTO(C:C;B:B;"ALG") da 75 (45 + 30). Escribila en una celda fuera de las columnas B y C (por ejemplo, F2); si no, Excel avisa de una referencia circular.
3. Sesiones de Álgebra de 40 minutos o más: =CONTAR.SI.CONJUNTO(B:B;"ALG";C:C;">=40") da 1 (solo la de 45).

## Para qué te sirve

- **BUSCARX es un JOIN hecho a mano.** En SQL (semana 5), el `JOIN` une dos tablas usando una clave, igual que acá. En la base de práctica vas a unir `materias` con `carreras`.
- **SUMAR.SI.CONJUNTO es un WHERE más un SUM.** Con la hoja Sesiones de este ejemplo, "sumá los minutos de ALG" en SQL sería `SELECT SUM(minutos) FROM sesiones WHERE codigo = 'ALG';`. (En la base de práctica no hay códigos: ahí probá `WHERE area = 'Lógica'`, que da 215.) Si querés el total de cada materia, en SQL es un `GROUP BY` (semana 4).
- Las dos funciones aparecen en cualquier trabajo con datos en Excel y en las planillas de estadística de la LAyGD.

## Preguntas de práctica

1. ¿Qué muestra BUSCARX si no encuentra el valor y no pusiste el 4.º argumento? ¿Cómo hacés que diga "No existe"?
2. Encontrá el error: =SUMAR.SI.CONJUNTO(B:B;"Lógica";C:C) (el tema está en B y los minutos en C).
3. Con el tema en B y los minutos en C, escribí la fórmula que cuenta las sesiones de Lógica de 60 minutos o más.
4. ¿Por qué con BUSCARV hay que poner FALSO al final y con BUSCARX no hace falta?
5. Explicá con tus palabras qué tienen en común BUSCARX y una clave foránea.

---

## Respuestas

1. Muestra el error #N/D. Para que diga "No existe", se agrega como 4.º argumento: =BUSCARX(B2;Materias!A:A;Materias!B:B;"No existe").
2. El rango que se suma va primero: =SUMAR.SI.CONJUNTO(C:C;B:B;"Lógica"). Como estaba, Excel toma B:B como lo que hay que sumar y espera un rango en el 2.º lugar, pero encuentra un texto ("Lógica"): la fórmula da error.
3. =CONTAR.SI.CONJUNTO(B:B;"Lógica";C:C;">=60").
4. Porque BUSCARV, si no le decís nada, busca una coincidencia aproximada (pensada para listas ordenadas) y puede devolver un dato equivocado sin avisar. BUSCARX busca exacto por defecto.
5. Las dos conectan dos tablas con un código. La clave foránea guarda el código de la otra tabla (el `codigo` de la materia en cada sesión), y BUSCARX usa ese código para ir a buscar el resto de los datos (el nombre de la materia).
