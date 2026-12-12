# Excel: tablas dinámicas y gráficos

- **Carreras:** las tres. LAyGD: el ingreso usa Excel en todo el cuadernillo, y la estadística descriptiva de Introducción al AyGD se hace con resúmenes como estos. UNdeC: Ciencia de Datos (análisis de datos).
- **Fuente:** elaboración propia para Night (2026-12-12). Datos de práctica: la "Base de datos 04, Ventas" de la [biblioteca de El Tío Tech](https://eltiotech.com/biblioteca/) (consultada el 2026-12-12). Se baja de ahí y **no se sube al repositorio**, porque el sitio la ofrece solo para uso educativo. Los números de este apunte salen de esa base.
- **Fecha:** 2026-12-12
- **Días del plan:** semana 4 (4 y 6 de enero de 2027). Antes conviene repasar [Excel básico](2026-12-14_excel-formulas-y-tablas.md) y [SUMAR.SI.CONJUNTO](2026-12-21_excel-buscarx-y-sumar-si-conjunto.md). Va de la mano con [SQL II](2027-01-01_sql-group-by-having.md).

## En palabras simples

Una **tabla dinámica** es una forma de resumir una tabla grande sin escribir fórmulas. Le decís "poné los países en filas y sumá los importes", y Excel arma el resumen: una fila por país, con su total.

Es lo mismo que hiciste con `SUMAR.SI.CONJUNTO`, pero sin escribir una fórmula por cada país. Y es lo mismo que un `GROUP BY` de SQL, pero con el mouse.

Un **gráfico** muestra ese resumen de un vistazo. Cada tipo de gráfico sirve para una pregunta distinta. Elegir mal el gráfico es tan común como elegir mal el modelo.

## Conceptos clave

- **Las cuatro áreas** del panel "Campos de tabla dinámica":
  - **Filas:** los grupos (un país por fila);
  - **Columnas:** otra forma de partir los grupos (por ejemplo, una columna por forma de pago);
  - **Valores:** lo que se resume (la suma de los importes);
  - **Filtros:** lo que se deja afuera (por ejemplo, solo Argentina).
- **Cómo se resume:** si arrastrás un número a Valores, Excel lo **suma**. Si es texto, lo **cuenta**. Se cambia con clic en el campo → **Configuración de campo de valor** → Suma, Cuenta, Promedio, Máx. o Mín. Son las mismas funciones de agregación de SQL.
- **Mostrar valores como:** en esa misma ventana, "% del total general" pasa los números a porcentajes.
- **No se actualiza sola:** si cambiás los datos, la tabla dinámica sigue mostrando lo viejo hasta que hacés clic derecho → **Actualizar**.
- **Fechas:** si ponés una fecha en Filas, Excel suele agruparla por meses, trimestres y años. Si no lo hace, clic derecho en una fecha → **Agrupar** → Meses.
- **Qué gráfico usar:**
  - **columnas o barras** para comparar categorías (importe por país);
  - **líneas** para ver cómo algo cambia en el tiempo (importe por mes);
  - **circular** solo para mostrar partes de un total, con pocas partes (crédito o contado);
  - **dispersión** para ver si dos números se relacionan. Es el que usa el cuadernillo para las líneas de tendencia.
- **Gráfico dinámico:** un gráfico que sale de la tabla dinámica y cambia con ella. Se arma desde Insertar → **Gráfico dinámico**.

## Un ejemplo

### 1. Traer los datos

La base 04 es un archivo de texto con 239 ventas inventadas del año 2012, separadas por comas. Tiene 10 columnas: código, fecha, cliente, país, ciudad, producto, precio, cantidad, importe y forma de pago. Los números vienen escritos en inglés ("$ 1,020.0"), así que hay que avisarle a Excel:

1. **Datos → Obtener datos → Desde el texto/CSV** → elegí el archivo.
2. En "Origen del archivo" elegí **1252: Europeo occidental (Windows)**, para que salgan bien las tildes, y en "Delimitador", **Coma**. Tocá **Transformar datos**.
3. Seleccioná las columnas *Precio Unidad* e *Importe* → **Reemplazar los valores**: "$ " (signo y espacio) por nada.
4. Con las dos columnas seleccionadas, clic derecho → **Cambiar tipo → Usar configuración regional** → Número decimal, **Inglés (Estados Unidos)**. Así entiende que el punto es la coma decimal.
5. Si *Fecha Venta* quedó como texto, hacé lo mismo con Fecha y **Español (Argentina)**. Después, **Cerrar y cargar**.

La ventana de los pasos 3 a 5 es **Power Query**, la herramienta de Excel para traer y limpiar datos. Por ahora alcanza con estos pasos: el resto queda para después del ingreso.

### 2. La primera tabla dinámica

Clic en la tabla → **Insertar → Tabla dinámica** → Aceptar. Arrastrá *País Destinatario* a **Filas** e *Importe* a **Valores**:

| País | Suma de Importe |
|---|---|
| Brasil | 62.770,70 |
| Reino Unido | 40.431,90 |
| España | 27.968,10 |
| Argentina | 10.406,70 |
| **Total general** | **141.577,40** |

Arrastrá *Importe* otra vez a Valores y cambialo a **Cuenta**. Así ves cuántas ventas hubo: 101, 66, 44 y 28, que suman 239. Con "% del total general", Brasil es el 44,3 % de lo vendido.

### 3. El mismo resumen en SQL

Si la base estuviera en una tabla `ventas`, la tabla dinámica de arriba sería esta consulta:

```sql
SELECT pais, COUNT(*) AS ventas, SUM(importe) AS total
FROM ventas
GROUP BY pais
ORDER BY total DESC;
```

Filas es el `GROUP BY`, Valores son las funciones de agregación y Filtros es el `WHERE`.

### 4. Un gráfico

Con la tabla dinámica seleccionada: **Insertar → Gráfico dinámico → Columna**. Cada país es una columna. Si en Filas ponés *Fecha Venta* agrupada por meses, cambiá a **Línea**: vas a ver que marzo es el mejor mes y que en junio casi no hubo ventas.

### 5. Limpiar datos: la base trae errores a propósito

- En 46 ventas, el importe **no da** precio por cantidad, porque el precio está redondeado. Para encontrarlas, agregá una columna a la tabla con `=REDONDEAR([@[Precio Unidad]]*[@Cantidad]-[@Importe];2)` y filtrá lo que no da 0. El REDONDEAR evita los "casi cero" como *1E-14*, el mismo problema de decimales de los [modelos cuadráticos](../../LAyGD/ingreso/apuntes/2027-01-17_modelos-cuadraticos.md).
- Una ciudad está mal escrita: "Córdova". Si hubiera ventas a "Córdoba" y a "Córdova", la tabla dinámica las mostraría como **dos** ciudades. Se arregla con **Inicio → Buscar y seleccionar → Reemplazar**.

Antes de resumir, siempre se mira si los datos están bien. Un resumen de datos sucios da números limpios que mienten.

## Para qué te sirve

- **En el ingreso:** el cuadernillo usa gráficos de dispersión y líneas de tendencia todo el tiempo. Saber armar un gráfico y elegir el tipo es la base.
- **En la carrera:** la estadística descriptiva (frecuencias, totales, porcentajes) es esto: resumir datos por grupos y mostrarlos bien.
- **En bases de datos:** la tabla dinámica es la mejor forma de *ver* un `GROUP BY`. Si entendés una, entendés el otro.

## Preguntas de práctica

1. Querés saber cuántas ventas se pagaron a crédito y cuántas al contado. ¿Qué campo va en Filas, qué va en Valores y cómo se resume? ¿Qué da?
2. Arrastraste *Cod Venta* a Valores y Excel mostró "Suma de Cod Venta" con un número enorme. ¿Por qué pasó y cómo se arregla?
3. Con *Fecha Venta* en Filas (agrupada por meses) y la suma de *Importe*: ¿qué mes vendió más y cuál menos? ¿Qué tipo de gráfico usarías para mostrar los 12 meses?
4. Agregaste 5 ventas nuevas a la tabla, pero la tabla dinámica no cambió. ¿Qué pasó?
5. Explicá con tus palabras **por qué** una tabla dinámica con *Forma de Pago* en Filas y la suma de *Importe* en Valores es lo mismo que un `GROUP BY`. Escribí la consulta.

---

## Respuestas

1. *Forma de Pago* en **Filas** y *Forma de Pago* (o *Cod Venta*) en **Valores**, resumido como **Cuenta**. Da **151 a crédito y 88 al contado**, que suman 239.
2. *Cod Venta* es un número, y Excel **suma** los números que van a Valores: sumó los códigos, que no significan nada. Se arregla con clic en el campo → Configuración de campo de valor → **Cuenta**. Un número que es un código (como un DNI o un código postal) no se suma.
3. Vendió más en **marzo** ($32.904,60) y menos en **junio** ($25,00). Para 12 meses seguidos conviene un gráfico de **líneas**, porque muestra cómo cambia en el tiempo. Un gráfico circular con 12 partes no se entendería.
4. La tabla dinámica **no se actualiza sola**. Hay que hacer clic derecho → **Actualizar**. Si agregaste las ventas debajo de una tabla de Excel, la tabla se estira sola y la dinámica las toma al actualizar.
5. Las dos cosas juntan las filas que tienen el mismo valor en una columna (la forma de pago) y resumen cada grupo con una función (la suma). Filas es el `GROUP BY` y Valores es el `SUM`: `SELECT forma_pago, SUM(importe) FROM ventas GROUP BY forma_pago;`. Da 102.998,40 a crédito y 38.579,00 al contado.
