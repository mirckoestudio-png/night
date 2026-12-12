# Apuntes para buscar: la lista

- **Carreras:** las tres.
- **Fuente:** el plan de Night (`docs/plan-2027.md`), el temario del cuadernillo del ingreso LAyGD, los cuadernillos de la UNdeC y los planes de estudio de `estudios/`. Armada el 2026-12-12.
- **Estado:** en curso. Tildá cada tema cuando le pases material a Claude.

## Cómo funciona

1. Buscás apuntes de universidades sobre un tema de esta lista (teóricos, guías de trabajos prácticos, ejercicios resueltos).
2. Se los pasás a Claude: **un link de Google Drive** o del sitio de una universidad, **el texto pegado** o **el PDF subido al chat**. Algunas webs no se pueden abrir desde la sesión de Claude: si pasa, pegá el texto o subí el PDF.
3. Claude los usa **de referencia** y escribe un apunte propio con el formato de Night, más sus tarjetas. **El material de la universidad no se sube** (el repositorio es público): solo queda el link como fuente.

Dónde buscar: los sitios de las cátedras de universidades nacionales (UNSL, UBA, UNLP, UNC, UTN, UNQ y otras), los repositorios abiertos como SEDICI (UNLP), y Khan Academy en español para estadística. Lo ideal: 2 fuentes por tema, una con teoría y otra con ejercicios resueltos.

## 1. Enero: lo que viene en el plan (semanas 4 a 8)

**Fuente ya encontrada para todo SQL:** [The SQL Booklet, referencia práctica](https://thesqlbooklet.com/es/referencia-practica/) (en español; la pasó la persona el 2026-12-12). Usa **SQL Server**, no SQLite: cambian algunos detalles (`TOP` en vez de `LIMIT`, `ISNULL` en vez de `IFNULL`). Sus temas 07 y 08 son la semana 4; 04, 05 y 10, la semana 5; 15 y 16, la semana 7; 17 y 18, las funciones de ventana de la semana 15.

**Para practicar SQL gratis en el navegador** (los recomendaba el profesor de un curso de Data Science que pasó la persona el 2026-12-12): [SQLBolt](https://sqlbolt.com/), el [quiz de JOIN de SQLZoo](https://sqlzoo.net/wiki/JOIN_Quiz), el ["Try SQL" de W3Schools](https://www.w3schools.com/sql/trysql.asp?filename=trysql_op_in), que trae una base de ventas parecida a la de El Tío Tech, y [HackerRank SQL](https://www.hackerrank.com/domains/sql), con ejercicios por nivel. Todos están en inglés. Sirven después de cada día de SQL, para practicar más allá de la base propia.

**Fuente abierta para modelado, normalización y SQL (semanas 2 a 7):** los módulos de "Bases de datos" de la UOC (Universitat Oberta de Catalunya), en español y de acceso abierto: [repositorio de la UOC](https://openaccess.uoc.edu/handle/10609/200). El módulo 4 ya es fuente del apunte de modelado; el 1 (introducción a las bases de datos) apareció en una biblioteca de Drive que pasó la persona el 2026-12-12. Que el repositorio tenga todos los módulos es **por confirmar**.

**Fuente vista para Excel:** [El Tío Tech, biblioteca](https://eltiotech.com/biblioteca/) (la pasó la persona el 2026-12-12). Lo que sirve:
- La **base de datos de ejemplo 04, de ventas**, para practicar las tablas dinámicas de la semana 4 y, con los mismos datos, el `GROUP BY`. Es un archivo de texto de 239 ventas inventadas del año 2012, con 10 columnas: fecha, cliente, país, ciudad, producto, precio, cantidad, importe y forma de pago. Se baja de la biblioteca y se abre en Excel; **no se sube al repositorio**, porque el sitio la ofrece solo para uso educativo. Trae errores a propósito para aprender a limpiar datos: en 46 filas el importe no da precio por cantidad (el precio está redondeado), y "Córdova" está mal escrito.
- Lo que no sirve: los libros en PDF. Muchos son libros comerciales (por ejemplo, el de tablas dinámicas y el de los 100 ejercicios) que el sitio comparte sin que quede claro el permiso de sus autores, y varios son de Excel 2007 o 2010, sin BUSCARX. Los apuntes de Night no se basan en ellos.

**Fuente abierta para estadística y probabilidad (semanas 5 a 7):** la [Guía de Estudio de Probabilidad y Estadística 2026](http://hdl.handle.net/11086/560226) de la Facultad de Ciencias Exactas, Físicas y Naturales de la UNC, en el Repositorio Digital de la UNC (licencia Creative Commons: se puede usar citándola, sin fines comerciales). La encontró la persona el 2026-12-12. Tiene 164 páginas y está pensada para ingeniería. Lo que sirve:
- La **unidad 1, estadística descriptiva** (población y muestra, tipos de datos, tablas de frecuencias, gráficos y medidas), para las semanas 5 y 6.
- La **unidad 2, probabilidad y variables aleatorias**, para la semana 7.
- Ojo: es una guía de **preguntas y ejercicios**, casi sin teoría ni respuestas. La teoría la pone el apunte de Night, y los ejercicios de la guía sirven para practicar después. Las unidades 3 a 6 (modelos, estimación, pruebas de hipótesis y regresión) son de las materias de estadística de 1.º y 2.º año.
- Para la probabilidad de la semana 7, también sirve el capítulo 1 de [Probabilidades y estadística: análisis de datos](https://sedici.unlp.edu.ar/handle/10915/74877) (UNLP, 2019, Libros de Cátedra de SEDICI), que trae las resoluciones de los ejercicios al final. No tiene estadística descriptiva. El resto (variables aleatorias, inferencia y regresión) es para 1.º y 2.º año.

Van en el orden en que se estudian. Lo más urgente es la semana 4, que empieza el 1/1.

| Semana | Tema | Qué buscar | Para qué |
|---|---|---|---|
| 4 | [x] **SQL II: contar y agrupar** (ya tiene [apunte](apuntes/2027-01-01_sql-group-by-having.md), con The SQL Booklet) | COUNT, SUM, AVG, MIN, MAX, GROUP BY y HAVING (la diferencia entre WHERE y HAVING) | Laboratorio de Datos (LAyGD) y Bases de Datos I (UNdeC) |
| 4 | [x] **Excel: tablas dinámicas y gráficos** (ya tiene [apunte](apuntes/2027-01-04_excel-tablas-dinamicas-y-graficos.md)) | Armar una tabla dinámica, filtros, gráficos de barras, de líneas y circulares, y cuándo usar cada uno | Ingreso LAyGD y estadística |
| 4 | [x] **GeoGebra: primeros pasos** (ya tiene [apunte](apuntes/2027-01-07_geogebra-primeros-pasos.md)) | Graficar funciones, puntos de intersección, resolver ecuaciones y sistemas con GeoGebra | Ingreso LAyGD (se usa en todo el cuadernillo) |
| 5 | [ ] **SQL III: JOIN y NULL** | INNER JOIN y LEFT JOIN, alias de tablas, el JOIN que duplica filas, y qué es NULL (IS NULL, COUNT con NULL) | Lo mismo que SQL II |
| 5 | [ ] **Estadística descriptiva I** | Tipos de variables (cualitativas y cuantitativas), tablas de frecuencias (absoluta, relativa, acumulada), gráficos (barras, histograma), media, mediana y moda | Introducción al AyGD (LAyGD) y Probabilidad y Estadística (UNdeC) |
| 6 | [ ] **Normalización** | Dependencias funcionales, 1.ª, 2.ª y 3.ª forma normal, con ejemplos de tablas mal diseñadas y cómo se arreglan | Bases de datos (las tres carreras) |
| 6 | [ ] **Estadística descriptiva II** | Rango, varianza y desvío estándar, cuartiles y percentiles, diagrama de caja (boxplot), valores atípicos | Lo mismo que Estadística I |
| 7 | [ ] **SQL: crear tablas y modificar datos** | `CREATE TABLE` con tipos y restricciones (`PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `FOREIGN KEY`), `INSERT`, `UPDATE` y `DELETE` (y por qué siempre van con `WHERE`), `DROP TABLE`. The SQL Booklet tiene una ficha para cada uno | Bases de Datos I (UNdeC) y Laboratorio de Datos (LAyGD) |
| 7 | [ ] **Subconsultas y CTE** | Una consulta dentro de otra (en el WHERE y en el FROM), WITH (CTE), IN y EXISTS | SQL de nivel intermedio |
| 7 | [ ] **Probabilidad básica** | Experimento aleatorio, espacio muestral, regla de Laplace, probabilidad de la unión y de la intersección, complemento y probabilidad condicional | Probabilidad Aplicada (LAyGD) y Probabilidad y Estadística (UNdeC) |

## 2. El ingreso de la LAyGD (semanas 5 a 9): es eliminatorio

Es el temario del libro "Matemática para ingresantes" (UNSL, 2026). Si encontrás apuntes que usen **Excel o GeoGebra** para estos temas, mejor: el curso trabaja así.

**Fuente abierta principal: los Libros de Cátedra de la UNLP** (en [SEDICI](https://sedici.unlp.edu.ar/), con licencia Creative Commons: se pueden usar citándolos, sin fines comerciales). Los pasó la persona el 2026-12-12. Son libros de matemática para el primer año de carreras que no son de matemática, así que tienen el nivel del ingreso. En orden de utilidad:
- [Antromática](https://sedici.unlp.edu.ar/handle/10915/61142) (2017, para Antropología y Biología): el más parecido al ingreso. Capítulo 1: números reales, **inecuaciones** y valor absoluto. Capítulo 2: dominio e imagen y las funciones **lineal, cuadrática, exponencial** y logarítmica. Trae actividades.
- [Matemática en las Ciencias Naturales](https://sedici.unlp.edu.ar/handle/10915/85078) (2019, para Biología y Geología): la ecuación de la recta y la parábola (capítulo 3), **ecuaciones y sistemas** (capítulo 4) y funciones (capítulo 5).
- [Matemática básica para Ingeniería Agronómica y Forestal](https://sedici.unlp.edu.ar/handle/10915/32437) (2013): **ecuaciones** (capítulo 1), **sistemas de ecuaciones lineales** (capítulo 7) y funciones (capítulo 10).
- Lo que ninguno trae: **oferta y demanda** y **porcentajes**. Eso sale del cuadernillo de la UNSL.

**Fuente vista (de apoyo, no reemplaza al cuadernillo):** en el Repositorio Digital de la UNC hay informes de prácticas del Profesorado en Matemática (FAMAF) con las clases que dieron en escuelas secundarias, con actividades y problemas. Sirven para sacar ejemplos, no como apunte principal:
- función lineal: [Un abordaje de la función lineal a partir de la variación constante](http://hdl.handle.net/11086/29847) (2022);
- leer funciones: [Nociones que describen el comportamiento de funciones](http://hdl.handle.net/11086/554572) (2024);
- del enunciado a la ecuación: [Experiencia de enseñanza en ecuaciones de primer grado y lenguaje coloquial y simbólico](http://hdl.handle.net/11086/550182) (2023) e [Introducción al álgebra mediante ecuaciones](http://hdl.handle.net/11086/550164) (2023).

### Unidad 1: modelos funcionales

| Semana | Tema | Qué buscar |
|---|---|---|
| 5 | [x] **Funciones y modelos** (ya tiene [apunte](../LAyGD/ingreso/apuntes/2027-01-08_funciones-y-modelos.md)) | Qué es una función, variable independiente y dependiente, dominio e imagen, cómo leer una tabla y un gráfico |
| 5 | [x] **Función lineal** (ya tiene [apunte](../LAyGD/ingreso/apuntes/2027-01-09_modelos-lineales.md)) | Pendiente y ordenada al origen, la recta, la ecuación de la recta que pasa por dos puntos, problemas con costo fijo y variable. Las rectas paralelas y perpendiculares no están en el cuadernillo 2027: quedan para Introducción al Álgebra |
| 6 | [x] **Función exponencial** (ya tiene [apunte](../LAyGD/ingreso/apuntes/2027-01-15_modelos-exponenciales.md)) | Crecimiento y decrecimiento exponencial, interés compuesto, población, la diferencia entre crecer sumando (lineal) y multiplicando (exponencial) |
| 6 | [x] **Función cuadrática** (ya tiene [apunte](../LAyGD/ingreso/apuntes/2027-01-17_modelos-cuadraticos.md)) | La parábola, el vértice (máximo o mínimo), las raíces con la fórmula resolvente, el eje de simetría y problemas de máximos (área, ganancia) |
| 7 | [x] **Oferta y demanda** (ya tiene [apunte](../LAyGD/ingreso/apuntes/2027-01-22_oferta-y-demanda.md)) | Funciones de oferta y de demanda, punto de equilibrio, y costo, ingreso y ganancia |

### Unidad 2: ecuaciones e inecuaciones

| Semana | Tema | Qué buscar |
|---|---|---|
| 7 | [x] **Del enunciado a la ecuación** (ya tiene [apunte](apuntes/2027-01-24_del-enunciado-a-la-ecuacion.md)) | Pasar del lenguaje coloquial al simbólico, problemas con contexto. **También está en el ingreso de la UNdeC** (Lógica, clase 3) |
| 7 | [x] **Ecuaciones de primer grado** (ya tiene [apunte](apuntes/2027-01-26_ecuaciones.md)) | Ecuaciones equivalentes, despejar, qué operaciones pueden "romper" una ecuación (dividir por cero, elevar al cuadrado) |
| 8 | [x] **Proporcionalidad** (ya tiene [apunte](apuntes/2027-01-29_proporcionalidad.md)) | Directa e inversa, regla de tres simple y compuesta, porcentajes y puntos porcentuales |
| 8 | [x] **Inecuaciones** (ya tiene [apunte](../LAyGD/ingreso/apuntes/2027-01-31_inecuaciones.md)) | Resolver inecuaciones de primer grado, el cambio de sentido al multiplicar por un negativo, intervalos en la recta |
| 8 | [x] **Sistemas de ecuaciones** (ya tiene [apunte](apuntes/2027-02-02_sistemas-de-ecuaciones.md)) | Sistemas de 2 ecuaciones con 2 incógnitas: sustitución, igualación, reducción y gráfico, y cuándo no tienen solución o tienen infinitas. **También está en la UNdeC** |

## 3. El ingreso de la UNdeC: solo si te confirman que lo podés hacer a distancia

Hasta que la UNdeC confirme, buscá esto **después** de lo de arriba. La parte de Matemática sirve igual como repaso de base para la LAyGD.

### Matemática: el campo numérico

- [ ] **Los conjuntos numéricos:** naturales, enteros, racionales, irracionales y reales, y para qué existe cada uno.
- [ ] **Propiedades de las operaciones**, potencias y raíces con sus propiedades.
- [ ] **Enteros:** valor absoluto, regla de los signos, criterios de divisibilidad, primos y coprimos, MCD y mcm por factorización (con problemas).
- [ ] **Operaciones combinadas:** el orden en que se resuelven.
- [ ] **Racionales:** fracciones y sus operaciones, potencias con exponente negativo y fraccionario, simplificar radicales y racionalizar denominadores.

### Lógica: resolución de problemas (no es lógica proposicional)

- [ ] **Pensamiento computacional y sucesiones** de números y de letras.
- [ ] **Razonamiento abstracto y numérico:** matrices de figuras, porcentajes y cuadros numéricos.
- [ ] **Acertijos de ingenio:** de trasvasar líquidos, de cruzar un río y cuadrados o triángulos mágicos.

## 4. El 1.er cuatrimestre de la LAyGD (desde el 22/3): para la semana 15

Para mirar los temas una vez antes de la primera clase (pre-estudio). No hace falta antes de marzo.

- [ ] **Introducción al Álgebra:** combinatoria (permutaciones, variaciones y combinaciones), vectores, rectas y planos, y sistemas de ecuaciones con el método de Gauss. La lógica ya tiene apunte. Fuente abierta para más adelante: [Álgebra lineal: teoría, práctica (2023)](http://hdl.handle.net/11086/548508), de la UNC, con ejercicios (va más allá del 1.er cuatrimestre). Para la lógica y la combinatoria, en SEDICI: [Lógica para Informática](https://sedici.unlp.edu.ar/handle/10915/61426) (2017) y [Notas de álgebra y matemática discreta](https://sedici.unlp.edu.ar/handle/10915/35236) (2014).
- [ ] **Cálculo I:** límites, derivadas (qué miden y cómo encontrar máximos y mínimos) e integrales (área bajo una curva). Fuente abierta: [Al infinito y más allá](https://sedici.unlp.edu.ar/handle/10915/161687) (UNLP, 2023), el libro de Matemática 2 de la Facultad de Informática.
- [ ] **Ciencia, Tecnología y Sociedad:** qué es la ciencia y el método científico, y el uso ético de los datos (privacidad).

## Para más adelante (todavía no)

- **LAyGD, 2.º cuatrimestre:** Álgebra Matricial (matrices y determinantes), Elementos de Programación (Python desde cero) e Introducción al AyGD (estadística descriptiva, distribución normal, muestreo y regresión).
  - **Python, fuentes ya encontradas (gratis y en español):** ["Python para todos", de Charles Severance](https://es.py4e.com/), con videos y ejercicios, y con un capítulo de bases de datos en SQLite, el mismo motor de la base de práctica; y el [tutorial oficial de Python](https://docs.python.org/es/3/tutorial/), traducido por la comunidad Python Argentina. Aparecieron en versiones viejas en una biblioteca de Drive que pasó la persona el 2026-12-12: conviene usar estas, que están al día.
- **PostgreSQL** (otro motor de bases de datos, muy usado en el trabajo; para 2.º año): el libro abierto "Administración de bases de datos con PostgreSQL" (3Ciencias, 2017), que se consigue gratis en Dialnet. También apareció en esa biblioteca.
- **UNdeC, 1.er año** (si cursás): Cálculo, Álgebra o Matemática I, Algoritmos y Estructuras de Datos, Probabilidad y Estadística, Sistemas I e Inglés.
- **Ya tienen apunte** (no hace falta buscar): lógica proposicional, conjuntos, Excel básico, BUSCARX y SUMAR.SI.CONJUNTO, modelado de datos, SQL I y SQL II. Si encontrás algo mejor de estos temas, pasalo igual y se mejora el apunte.
