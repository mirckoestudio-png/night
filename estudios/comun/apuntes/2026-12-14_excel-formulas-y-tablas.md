# Excel básico: fórmulas, referencias, tablas, SI y formato condicional

- **Carreras:** las tres. LAyGD: Excel se usa en el ingreso y en las materias de estadística. Sirve igual en Google Sheets.
- **Fuente:** elaboración propia para Night, a partir del plan (semana 1). Para leer más, la ayuda oficial de Microsoft (consultada el 2026-12-12): [Información general sobre fórmulas en Excel](https://support.microsoft.com/es-ES/Excel/get-started/overview-of-formulas-in-excel).
- **Fecha:** 2026-12-12
- **Estado:** pendiente
- **Días del plan:** 14 (Excel I) y 17 de diciembre (Excel II)

## En palabras simples

Una planilla es una grilla de **celdas**. Cada celda tiene una dirección: columna (letra) y fila (número), como B3. Si escribís algo que empieza con **=**, Excel lo toma como una **fórmula** y muestra el resultado.

Lo más importante de la semana: cuando copiás una fórmula, Excel **corre las referencias** solas. Si no querés que una se mueva, la fijás con **$**.

Una **tabla** (Ctrl+T) es una planilla ordenada: una fila por registro y una columna por dato. Con eso, ordenar, filtrar y calcular se vuelve fácil, y la planilla se parece a una tabla de base de datos.

## Conceptos clave

- **Celda y rango:** B3 es una celda; B2:B10 es un rango (de B2 a B10).
- **Fórmula:** empieza con =. Por ejemplo, =B2+B3.
- **Función:** una fórmula que ya viene hecha: =SUMA(B2:B10), =PROMEDIO(B2:B10), =MAX(...), =MIN(...), =CONTAR(...) (cuenta números) y =CONTARA(...) (cuenta celdas no vacías).
- **Punto y coma:** con la configuración de Argentina, los argumentos se separan con ; porque la coma es la de los decimales.
- **Referencia relativa (B2):** al copiar la fórmula una fila más abajo, pasa a B3.
- **Referencia absoluta ($B$2):** no se mueve nunca. La tecla **F4** pone y saca los $ (en muchas notebooks es Fn + F4).
- **Referencia mixta ($B2 o B$2):** fija solo la columna o solo la fila.
- **Tabla (Ctrl+T):** le da nombre al rango, agrega filtros, copia las fórmulas sola a las filas nuevas y puede mostrar una fila de totales. En Google Sheets está en Formato → Convertir en tabla.
- **SI:** =SI(prueba; valor si es verdadero; valor si es falso). Se combina con Y, O y NO, como en lógica.
- **Formato condicional:** pinta una celda según su valor (Inicio → Formato condicional).
- **La regla de oro:** una fila por registro, una columna por dato, sin celdas combinadas y sin totales mezclados con los datos.

## Un ejemplo

Tus sesiones de estudio, con los minutos en la columna C:

| | A | B | C | D |
|---|---|---|---|---|
| 1 | fecha | tema | minutos | % del total |
| 2 | 2026-12-11 | Lógica I | 45 | =C2/$C$5 |
| 3 | 2026-12-12 | Lógica II | 60 | =C3/$C$5 |
| 4 | 2026-12-14 | Excel I | 50 | =C4/$C$5 |
| 5 | | Total | =SUMA(C2:C4) | |

1. En C5, =SUMA(C2:C4) da 155.
2. En D2 escribís =C2/$C$5 y la copiás hacia abajo. C2 se corre (C3, C4), pero $C$5 queda fijo. Da 29 %, 39 % y 32 % (con formato de porcentaje).
3. Si hubieras escrito =C2/C5 sin $, al copiarla quedaría =C3/C6, y C6 está vacía: aparece el error #¡DIV/0!.
4. En E2, =SI(C2>=60;"Bien";"Corto") marca las sesiones largas. La de 60 minutos dice "Bien", porque >= incluye al 60.

(La fila de total va acá para el ejemplo. En una tabla real, la de Ctrl+T, el total va en su fila de totales o en otra hoja, así no se mezcla con los datos.)

## Para qué te sirve

- Una tabla de Excel bien hecha **es** una tabla de base de datos: fila = registro, columna = atributo. Es el puente con el modelado de la semana 2.
- Filtrar en Excel es lo mismo que el `WHERE` de SQL, y ordenar es el `ORDER BY`.
- El SI con Y y O es la lógica de la semana 1 aplicada.

## Preguntas de práctica

1. ¿Qué pasa si escribís B2+B3 en una celda, sin el =?
2. Copiás la fórmula =B2*$E$1 de la fila 2 a la fila 5. ¿Cómo queda?
3. ¿Qué devuelve =SI(C2>60;"Bien";"Corto") si C2 vale 60? ¿Y si la fórmula usara >= en vez de >?
4. Tenés minutos en C2:C20 y el total en C21. Escribí la fórmula de D2 para el porcentaje de cada fila, lista para copiar hacia abajo.
5. Explicá con tus palabras por qué conviene una fila por registro y no combinar celdas.

---

## Respuestas

1. Excel lo toma como texto y muestra "B2+B3" tal cual. Sin el = no hay fórmula.
2. =B5*$E$1. B2 es relativa y se corre 3 filas; $E$1 es absoluta y queda igual.
3. Con > devuelve "Corto", porque 60 no es mayor que 60. Con >= devolvería "Bien", porque >= significa "mayor o igual".
4. =C2/$C$21. El total tiene que ir con $ para que no se corra al copiar.
5. Porque así cada fila es una cosa (una sesión) y cada columna, un dato de esa cosa. Ordenar, filtrar, contar y pasar los datos a una base o a una tabla dinámica (un resumen automático que se ve en la semana 4) funciona solo. Las celdas combinadas y los totales en el medio rompen los filtros y los cálculos.
