// ============================================================
// plan.js — tu plan de preparación (diciembre a marzo)
// ------------------------------------------------------------
// Este archivo tiene solo DATOS, nada de lógica: la app los lee para
// mostrarte qué toca hoy. Las fechas van en formato AAAA-MM-DD, que es
// el formato que usan las bases de datos (y además se ordena bien).
// ============================================================

const PLAN_SEMANAS = [
  { n: 1,  desde: '2026-12-11', hasta: '2026-12-17', foco: 'Lógica y conjuntos · Excel básico' },
  { n: 2,  desde: '2026-12-18', hasta: '2026-12-24', foco: 'Modelado de datos: entidades, relaciones y claves · Excel: BUSCARX y SUMAR.SI.CONJUNTO' },
  { n: 3,  desde: '2026-12-25', hasta: '2026-12-31', foco: 'SQL I: SELECT, WHERE y ORDER BY (semana liviana por las fiestas)' },
  { n: 4,  desde: '2027-01-01', hasta: '2027-01-07', foco: 'SQL II: GROUP BY y HAVING · Excel: tablas dinámicas y gráficos · GeoGebra: primeros pasos' },
  // De la semana 5 a la 8: el cuadernillo de Matemática del ingreso a la LAyGD (UNSL).
  { n: 5,  desde: '2027-01-08', hasta: '2027-01-14', foco: 'Ingreso LAyGD, unidad 1: modelos lineales · SQL III: JOIN · Estadística descriptiva I' },
  { n: 6,  desde: '2027-01-15', hasta: '2027-01-21', foco: 'Ingreso LAyGD, unidad 1: modelos exponenciales y cuadráticos · Normalización · Estadística descriptiva II' },
  { n: 7,  desde: '2027-01-22', hasta: '2027-01-28', foco: 'Ingreso LAyGD: oferta y demanda (fin de la unidad 1) y ecuaciones (unidad 2) · SQL: crear tablas y modificar datos, subconsultas y CTE · Probabilidad básica' },
  { n: 8,  desde: '2027-01-29', hasta: '2027-02-04', foco: 'Ingreso LAyGD, unidad 2: proporcionalidad, inecuaciones y sistemas de ecuaciones · Repaso de SQL' },
  { n: 9,  desde: '2027-02-05', hasta: '2027-02-09', foco: 'Simulacro con todo el cuadernillo · Libro "Herramientas del entorno virtual" · Dejar lista el aula virtual' },
  // Del 10 de febrero al 15 de marzo: el curso de ingreso (virtual, obligatorio y eliminatorio).
  { n: 10, desde: '2027-02-10', hasta: '2027-02-16', foco: 'Curso de ingreso LAyGD (prioridad) · 15 minutos diarios de SQL y repaso' },
  { n: 11, desde: '2027-02-17', hasta: '2027-02-23', foco: 'Curso de ingreso LAyGD (prioridad) · 15 minutos diarios de SQL y repaso' },
  { n: 12, desde: '2027-02-24', hasta: '2027-03-02', foco: 'Curso de ingreso LAyGD (prioridad) · 15 minutos diarios de SQL y repaso' },
  { n: 13, desde: '2027-03-03', hasta: '2027-03-09', foco: 'Curso de ingreso LAyGD (prioridad) · 15 minutos diarios de SQL y repaso' },
  { n: 14, desde: '2027-03-10', hasta: '2027-03-15', foco: 'Cierre del curso de ingreso LAyGD (termina el 15 de marzo) · 15 minutos diarios de SQL' },
  { n: 15, desde: '2027-03-16', hasta: '2027-03-21', foco: 'Descanso y transición: organizar el 1.er cuatrimestre (Cálculo I, Introducción al Álgebra y CTS) · SQL: funciones de ventana' },
];

// Las etapas del plan: agrupan las semanas en la línea de tiempo de la pestaña Temas.
// "desde" es la primera semana de cada etapa; la etapa sigue hasta que empieza la próxima.
const PLAN_ETAPAS = [
  { desde: 1,  nombre: 'Bases: lógica, Excel, modelado y SQL' },
  { desde: 5,  nombre: 'Cuadernillo del ingreso LAyGD' },
  { desde: 9,  nombre: 'Simulacro y preparativos' },
  { desde: 10, nombre: 'Curso de ingreso LAyGD (del 10/2 al 15/3)' },
  { desde: 15, nombre: 'Transición a la cursada' },
];

// Los apuntes de cada tema (están en estudios/ y se leen en la pestaña Cerebro).
const APUNTES = {
  logica: 'estudios/comun/apuntes/2026-12-11_logica-proposicional.md',
  excel1: 'estudios/comun/apuntes/2026-12-14_excel-formulas-y-tablas.md',
  conjuntos: 'estudios/comun/apuntes/2026-12-15_conjuntos.md',
  modelado: 'estudios/comun/apuntes/2026-12-18_modelado-de-datos.md',
  excel2: 'estudios/comun/apuntes/2026-12-21_excel-buscarx-y-sumar-si-conjunto.md',
  sql1: 'estudios/comun/apuntes/2026-12-25_sql-select-where-order-by.md',
  sql2: 'estudios/comun/apuntes/2027-01-01_sql-group-by-having.md',
  excel3: 'estudios/comun/apuntes/2027-01-04_excel-tablas-dinamicas-y-graficos.md',
  geogebra: 'estudios/comun/apuntes/2027-01-07_geogebra-primeros-pasos.md',
  funciones: 'estudios/LAyGD/ingreso/apuntes/2027-01-08_funciones-y-modelos.md',
  lineales: 'estudios/LAyGD/ingreso/apuntes/2027-01-09_modelos-lineales.md',
  sql3: 'estudios/comun/apuntes/2027-01-10_sql-join-y-null.md',
  estadistica1: 'estudios/comun/apuntes/2027-01-13_estadistica-descriptiva-1.md',
  exponenciales: 'estudios/LAyGD/ingreso/apuntes/2027-01-15_modelos-exponenciales.md',
  normalizacion: 'estudios/comun/apuntes/2027-01-16_normalizacion.md',
  cuadraticos: 'estudios/LAyGD/ingreso/apuntes/2027-01-17_modelos-cuadraticos.md',
  estadistica2: 'estudios/comun/apuntes/2027-01-20_estadistica-descriptiva-2.md',
};

// Las semanas 1 a 6, día por día (hasta el 21 de enero). "area" es el tema que se elige solo en Estudiar;
// "apunte" es el que se abre con el botón "Leer el apunte" de Hoy.
const PLAN_DIAS = {
  '2026-12-11': {
    area: 'Lógica',
    apunte: APUNTES.logica,
    tema: 'Lógica I: proposiciones y los conectores Y, O, NO',
    hacer: 'Escribí 10 frases de tu día como proposiciones ("estudié más de una hora") y decidí si son verdaderas o falsas. Después combiná algunas con Y, O y NO y decidí el valor de cada combinación.',
    extra: 'A la noche, hacé tu primer cierre en Night.',
  },
  '2026-12-12': {
    area: 'Lógica',
    apunte: APUNTES.logica,
    tema: 'Lógica II: tablas de verdad y el "si… entonces"',
    hacer: 'Armá a mano las tablas de verdad de Y, O y NO. Después la de "p Y (q O NO r)". Comprobalas con Claude.',
    pista: 'Incluí el condicional "si p entonces q" y por qué es verdadero cuando p es falso.',
    extra: 'Trámite del día: mandá a docdigital@undec.edu.ar los 4 documentos del paso 2 de la UNdeC: DNI frente y dorso, formulario firmado, foto 3×3 con fondo azul y copia autenticada del título. Los tildás en Carreras → UNdeC.',
  },
  '2026-12-13': {
    area: 'Lógica',
    apunte: APUNTES.logica,
    tema: 'Repaso con la técnica Feynman (día liviano)',
    hacer: 'Sin mirar nada, explicale a Claude lo que aprendiste de lógica como si fuera para un chico de 12 años. Pedile que te marque los errores y lo que te faltó. Después mirá tu progreso en la pestaña Cerebro de Night.',
    pista: 'En vez de explicarme vos, pedime que yo te explique lógica proposicional y marcame los errores y huecos de mi explicación.',
  },
  '2026-12-14': {
    area: 'Excel',
    apunte: APUNTES.excel1,
    tema: 'Excel I: celdas, fórmulas y referencias',
    hacer: 'Hacé una planilla con tus sesiones de estudio de estos días (fecha, tema, minutos). Usá =SUMA y =PROMEDIO. Copiá una fórmula con y sin $ (por ejemplo $B$2) y mirá qué cambia.',
    extra: 'Si no tenés Excel, usá Google Sheets: es gratis y para esto sirve igual.',
    pista: 'Explicame la diferencia entre referencias relativas y absolutas con un ejemplo que pueda copiar.',
  },
  '2026-12-15': {
    area: 'Conjuntos',
    apunte: APUNTES.conjuntos,
    tema: 'Conjuntos I: unión, intersección y diferencia',
    hacer: 'Hacé dos listas: series o películas que viste vos y las que vio alguien cercano. Calculá la unión, la intersección y las dos diferencias. Dibujá el diagrama de Venn.',
  },
  '2026-12-16': {
    area: 'Conjuntos',
    apunte: APUNTES.conjuntos,
    tema: 'Conjuntos II: el puente hacia SQL',
    hacer: 'Traducí 5 preguntas a condiciones lógicas, por ejemplo "alumnos mayores de 18 Y que viven en mi ciudad". Después pedile a Claude que te muestre cómo se escribirían en SQL, solo para mirar.',
    pista: 'Mostrame cómo la lógica y los conjuntos aparecen en SQL (WHERE, AND, OR, NOT, UNION, INTERSECT), sin pretender que ya sepa SQL.',
  },
  '2026-12-17': {
    area: 'Excel',
    apunte: APUNTES.excel1,
    tema: 'Excel II: tablas, filtros, SI y formato condicional',
    hacer: 'Convertí la planilla del lunes en una tabla (Ctrl+T). Ordená y filtrá. Agregá una columna con =SI(C2>=60;"Bien";"Corto") y pintá en color los días largos con formato condicional.',
  },

  // Semana 2: modelado de datos y Excel (BUSCARX y SUMAR.SI.CONJUNTO).
  '2026-12-18': {
    area: 'Modelado',
    apunte: APUNTES.modelado,
    tema: 'Modelado I: entidades, atributos y qué representa una fila',
    hacer: 'Hacé una lista de las "cosas" de tu estudio que querrías guardar: carreras, materias, sesiones, trámites. Cada una es una entidad. Para cada una, anotá 4 datos (sus atributos) y completá la frase "cada fila es una ___".',
    pista: 'Explicame qué es una entidad y un atributo con el ejemplo de una biblioteca, y por qué "¿qué representa una fila?" es la pregunta más importante.',
  },
  '2026-12-19': {
    area: 'Modelado',
    apunte: APUNTES.modelado,
    tema: 'Modelado II: claves primarias y foráneas',
    hacer: 'A cada entidad de ayer ponele una clave primaria: un dato que nunca se repite. Probá con el nombre y buscá por qué falla. Después agregale a "sesiones" la columna que dice de qué materia es cada una: esa es una clave foránea.',
    pista: 'Explicame clave primaria y clave foránea con el ejemplo de los pedidos de un negocio, y qué pasa si una clave foránea apunta a algo que no existe.',
  },
  '2026-12-20': {
    area: 'Modelado',
    apunte: APUNTES.modelado,
    tema: 'Repaso con la técnica Feynman (día liviano)',
    hacer: 'Sin mirar nada, explicale a Claude qué es una entidad, una clave primaria y una clave foránea, como si fuera para un chico de 12 años. Pedile que te marque los errores. Después hacé tus tarjetas en la pestaña Cerebro.',
    pista: 'En vez de explicarme vos, pedime que yo te explique entidades y claves, y marcame los errores y huecos de mi explicación.',
  },
  '2026-12-21': {
    area: 'Excel',
    apunte: APUNTES.excel2,
    tema: 'Excel III: BUSCARX, la clave foránea de Excel',
    hacer: 'Hacé una hoja "Materias" con código, nombre y carrera de 5 materias. En tu planilla de sesiones sumá una columna con el código de la materia y traé el nombre con =BUSCARX(código;Materias!A:A;Materias!B:B). Probá con un código que no existe y mirá qué pasa.',
    extra: 'BUSCARX anda en Google Sheets y en Excel 2021 o más nuevo. Si tu Excel es anterior, usá BUSCARV.',
    pista: 'Explicame BUSCARX con un ejemplo y qué tiene que ver con las claves foráneas de una base de datos.',
  },
  '2026-12-22': {
    area: 'Modelado',
    apunte: APUNTES.modelado,
    tema: 'Modelado III: relaciones 1 a 1, 1 a muchos y muchos a muchos',
    hacer: 'Clasificá estos pares: carrera y materias; materia y sesiones; persona y DNI; estudiantes y materias. Para el de muchos a muchos, inventá la tabla del medio. Después dibujá el diagrama entidad-relación de tu estudio.',
    pista: 'Explicame los tres tipos de relaciones con ejemplos de un club de fútbol, para que después yo clasifique los míos.',
  },
  '2026-12-23': {
    area: 'Excel',
    apunte: APUNTES.excel2,
    tema: 'Excel IV: SUMAR.SI.CONJUNTO y CONTAR.SI.CONJUNTO',
    hacer: 'En tu planilla de sesiones, sumá los minutos de una materia con =SUMAR.SI.CONJUNTO(columna de minutos;columna de materia;"Lógica"). Después contá las sesiones de 60 minutos o más con CONTAR.SI.CONJUNTO. Al final, sumá una segunda condición, por ejemplo la fecha.',
    pista: 'Explicame SUMAR.SI.CONJUNTO y CONTAR.SI.CONJUNTO, y mostrame cómo se haría lo mismo en SQL con WHERE y GROUP BY, solo para mirar.',
  },
  '2026-12-24': {
    area: 'Modelado',
    apunte: APUNTES.modelado,
    tema: 'Tu primer diseño: la base de datos de tu estudio (día liviano)',
    hacer: 'Pasá en limpio tu diseño: entidades, atributos, claves y relaciones. Después pedile a Claude que te muestre las tablas de la base de práctica de SQL (carreras, materias y sesiones) y compará qué hiciste igual y qué distinto. Esa base la usás la semana que viene.',
    extra: 'Es Nochebuena: con 45 minutos alcanza.',
    pista: 'Revisá mi diseño de base de datos: si cada tabla tiene clave primaria, si las relaciones están bien y qué representa una fila de cada tabla. Dame pistas primero, no me lo corrijas entero.',
  },

  // Semana 3: SQL I, liviana por las fiestas. Usa los niveles 1 y 2 de estudios/sql/ejercicios.md.
  '2026-12-25': {
    area: 'SQL',
    apunte: APUNTES.sql1,
    tema: 'SQL I: qué es SQL y las tablas de tu base de práctica (día liviano)',
    hacer: 'Solo 20 minutos. Pedile a Claude "/sql" y mirá las 3 tablas de la base de práctica: carreras, materias y sesiones. Para cada una, contestá la pregunta de la semana pasada: ¿qué representa una fila?',
    extra: 'Es Navidad: si no tenés ganas, saltealo. Queda pendiente en Temas y lo hacés otro día.',
    pista: 'Explicame qué es SQL y qué es una consulta con el ejemplo de pedirle algo a quien atiende una biblioteca, sin escribir código todavía.',
  },
  '2026-12-26': {
    area: 'SQL',
    apunte: APUNTES.sql1,
    tema: 'SQL I: SELECT, FROM y ORDER BY',
    hacer: 'Con "/sql", hacé los ejercicios 1 a 3 (nivel 1): mostrá una tabla entera, después solo dos columnas y después las materias en orden alfabético. Fijate dónde quedan "Álgebra" y "Ética" y pensá por qué.',
    pista: 'Explicame SELECT, FROM y ORDER BY con la tabla carreras de mi base de práctica. Dame un ejemplo y después dejame escribir a mí.',
  },
  '2026-12-27': {
    area: 'SQL',
    apunte: APUNTES.sql1,
    tema: 'Repaso con la técnica Feynman (día liviano)',
    hacer: 'Sin mirar nada, explicale a Claude qué hace una consulta con SELECT, FROM y ORDER BY, y qué tiene que ver con las tablas que diseñaste la semana pasada. Pedile que te marque los errores. Después hacé tus tarjetas en Cerebro.',
    pista: 'En vez de explicarme vos, pedime que yo te explique SELECT, FROM y ORDER BY, y marcame los errores y huecos de mi explicación.',
  },
  '2026-12-28': {
    area: 'SQL',
    apunte: APUNTES.sql1,
    tema: 'SQL I: filtrar con WHERE, AND y OR',
    hacer: 'Con "/sql", hacé los ejercicios 4 a 6 (nivel 2). En el 6 tienen que salir 5 materias: si te salen más, revisá los paréntesis. Es la misma lógica de Y y O de la semana 1.',
    pista: 'Explicame WHERE, AND y OR, y por qué "A AND B OR C" no es lo mismo que "A AND (B OR C)". Usá las tablas de verdad que ya vi.',
  },
  '2026-12-29': {
    area: 'SQL',
    apunte: APUNTES.sql1,
    tema: 'SQL I: NOT, LIMIT y LIKE',
    hacer: 'Con "/sql", hacé los ejercicios 7 a 9 (nivel 2): lo que NO es del primer cuatrimestre, las 2 sesiones más largas y las materias con "Datos" en el nombre.',
    pista: 'Explicame NOT, LIMIT y LIKE con el comodín %, con un ejemplo de cada uno en mi base de práctica.',
  },
  '2026-12-30': {
    area: 'SQL',
    apunte: APUNTES.sql1,
    tema: 'SQL I: tus propias preguntas a la base',
    hacer: 'Escribí en castellano 5 preguntas que te interesen sobre tus carreras y tus sesiones ("¿qué materias de Estadística hay en 2.º año?"). Traducilas a SQL con "/sql" y corré cada una. Si una no se puede contestar con lo que sabés, anotala para enero.',
    pista: 'Ayudame a traducir mis preguntas a SQL con SELECT, WHERE y ORDER BY. Dame pistas de a una, no la consulta entera.',
  },
  '2026-12-31': {
    area: 'Otro',
    tema: 'Cierre del año: lo que aprendiste en diciembre (día liviano)',
    hacer: 'Hacé las tarjetas de hoy en Cerebro y mirá Tu progreso. Después escribí en 3 líneas qué aprendiste en diciembre (lógica, conjuntos, modelado, Excel y SQL) y qué te costó más. Con 30 minutos alcanza.',
    extra: 'Es fin de año: lo que te costó más es lo primero que repasás en enero.',
    pista: 'Haceme 10 preguntas cortas, de a una, mezclando lógica, conjuntos, modelado, Excel y SQL, para ver qué me quedó del año.',
  },
  // Semana 4: SQL II, tablas dinámicas y GeoGebra.
  '2027-01-01': {
    area: 'SQL',
    apunte: APUNTES.sql2,
    tema: 'SQL II: resumir con COUNT, SUM, AVG, MIN y MAX (día liviano)',
    hacer: 'Leé "En palabras simples" y "Conceptos clave" del apunte de SQL II. Después, con "/sql", hacé los ejercicios 10 y 11 (nivel 3). Con 30 minutos alcanza.',
    extra: 'Es 1 de enero: arrancá el año con poco, pero arrancá.',
    pista: 'Explicame qué hace una función de agregación con un ejemplo de mi base de práctica, y la diferencia entre COUNT(*) y COUNT(columna).',
  },
  '2027-01-02': {
    area: 'SQL',
    apunte: APUNTES.sql2,
    tema: 'SQL II: GROUP BY, un resumen por grupo',
    hacer: 'Con "/sql", hacé el ejercicio 12 (minutos por área). Antes de correrlo, escribí en un papel qué grupos esperás ver. Después probá la "regla de oro": poné en el SELECT una columna que no esté en el GROUP BY y fijate qué pasa.',
    pista: 'Explicame GROUP BY con la idea de separar fotocopias en pilas y contar cada pila. Después dame un ejercicio con mi tabla de sesiones.',
  },
  '2027-01-03': {
    area: 'SQL',
    apunte: APUNTES.sql2,
    tema: 'Repaso con la técnica Feynman (día liviano)',
    hacer: 'Sin mirar nada, explicale a Claude qué hacen COUNT, SUM y GROUP BY, como si fuera para un chico de 12 años. Pedile que te marque los errores. Después hacé tus tarjetas en Cerebro.',
    pista: 'En vez de explicarme vos, pedime que yo te explique COUNT, SUM y GROUP BY, y marcame los errores y huecos de mi explicación.',
  },
  '2027-01-04': {
    area: 'Excel',
    apunte: APUNTES.excel3,
    tema: 'Excel V: tu primera tabla dinámica',
    hacer: 'Bajá la "Base de datos 04, Ventas" de la biblioteca de El Tío Tech (eltiotech.com/biblioteca) y traela a Excel con los pasos del apunte. Armá la tabla dinámica de ventas por país (suma y cuenta). Tienen que darte 239 ventas en total.',
    extra: 'Si Excel no entiende los números, revisá el paso 4 del apunte: es la configuración regional.',
    pista: 'Ayudame a armar mi primera tabla dinámica paso a paso: qué va en Filas, qué en Valores y cómo cambio Suma por Cuenta. Preguntame qué veo en cada paso.',
  },
  '2027-01-05': {
    area: 'SQL',
    apunte: APUNTES.sql2,
    tema: 'SQL II: HAVING y la diferencia con WHERE',
    hacer: 'Con "/sql", hacé los ejercicios 13 a 15 (nivel 3). En cada uno, antes de escribir, decidí si la condición va en el WHERE (filtra filas) o en el HAVING (filtra grupos).',
    pista: 'Explicame la diferencia entre WHERE y HAVING con el orden en que la base lee la consulta: FROM, WHERE, GROUP BY, HAVING, SELECT.',
  },
  '2027-01-06': {
    area: 'Excel',
    apunte: APUNTES.excel3,
    tema: 'Excel VI: gráficos, y la tabla dinámica es un GROUP BY',
    hacer: 'Con la base de ventas: armá un gráfico de columnas por país y uno de líneas por mes. Después buscá las 46 ventas donde el importe no da precio por cantidad (sección 5 del apunte). Por último, escribí en un papel la consulta SQL de tu tabla dinámica.',
    pista: 'Preguntame qué gráfico usaría para cada cosa (comparar países, ver los meses, partes de un total) y por qué. Después pedime que traduzca mi tabla dinámica a SQL.',
  },
  '2027-01-07': {
    area: 'Matemática',
    apunte: APUNTES.geogebra,
    tema: 'GeoGebra: primeros pasos',
    hacer: 'Instalá GeoGebra Clásico 5 (geogebra.org/download) o usalo en el navegador. Hacé el ejemplo de los remises del apunte y las 5 preguntas. Mañana empieza el cuadernillo del ingreso y lo vas a usar todos los días.',
    extra: 'Mañana arranca la semana 5: el cuadernillo de Matemática del ingreso a la LAyGD.',
    pista: 'Guiame para graficar dos rectas en GeoGebra y encontrar dónde se cortan con Interseca. Dame un paso por vez y esperá a que te diga qué veo.',
  },
  // Semana 5: cuadernillo del ingreso (1.1 y 1.2), JOIN y Estadística I.
  '2027-01-08': {
    area: 'Matemática',
    apunte: APUNTES.funciones,
    tema: 'Ingreso LAyGD: funciones y modelos (1.1)',
    hacer: 'Leé el apunte y hacé el ejemplo de la panadería sin mirar la solución. Después, las 5 preguntas de práctica. En cada una, escribí el nombre completo de las dos variables con su unidad: el cuadernillo insiste en eso.',
    extra: 'Hoy arranca el cuadernillo del ingreso, que es eliminatorio. Si te trabás, usá "/tutor".',
    pista: 'Mostrame situaciones de la vida diaria y preguntame cuál es la entrada, cuál la salida, en qué unidad van y si es una función o no.',
  },
  '2027-01-09': {
    area: 'Matemática',
    apunte: APUNTES.lineales,
    tema: 'Ingreso LAyGD: modelos lineales, la pendiente y la ordenada (1.2)',
    hacer: 'Leé el apunte hasta "Un ejemplo" y rehacé en papel los dos casos: el de los alfajores y el de la batería. Después, las preguntas 1 a 3.',
    pista: 'Dame una tabla de valores por vez y preguntame si es lineal, cuánto vale la pendiente y qué quiere decir en palabras. No me des la fórmula.',
  },
  '2027-01-10': {
    area: 'SQL',
    apunte: APUNTES.sql3,
    tema: 'SQL III: JOIN, unir dos tablas (día liviano)',
    hacer: 'Leé "En palabras simples", "Conceptos clave" y el ejemplo 1 del apunte de JOIN. Después, con "/sql", hacé los ejercicios 16 y 17 (nivel 4).',
    extra: 'Es domingo: si solo hacés el 16, ya entendiste lo más importante.',
    pista: 'Explicame JOIN con una lista de alumnos y una lista de cursos. Después dame un ejercicio con mis tablas de carreras y materias, con pistas de a una.',
  },
  '2027-01-11': {
    area: 'Matemática',
    apunte: APUNTES.lineales,
    tema: 'Ingreso LAyGD: modelos lineales con Excel y GeoGebra (1.2)',
    hacer: 'Hacé el ejemplo del envío en Excel (gráfico de dispersión con línea de tendencia) y en GeoGebra (Recta). Las dos veces tiene que darte y = 200x + 2000. Después, las preguntas 4 y 5.',
    extra: 'En Excel, primero va la columna de las salidas (y) y después la de las entradas (x).',
    pista: 'Preguntame qué haría en Excel y en GeoGebra para encontrar la recta de una tabla de datos, paso a paso, y corregime.',
  },
  '2027-01-12': {
    area: 'SQL',
    apunte: APUNTES.sql3,
    tema: 'SQL III: LEFT JOIN y los datos que faltan (NULL)',
    hacer: 'Leé los ejemplos 2 y 3 del apunte de JOIN. Con "/sql", hacé los ejercicios 18 a 20 (nivel 5) y la pregunta 5 del apunte: qué carrera no tiene ninguna materia de Inglés.',
    pista: 'Mostrame consultas cortas con LEFT JOIN y NULL, y antes de correrlas preguntame cuántas filas van a salir y por qué.',
  },
  '2027-01-13': {
    area: 'Estadística',
    apunte: APUNTES.estadistica1,
    tema: 'Estadística I: tipos de variables y tablas de frecuencias',
    hacer: 'Leé el apunte hasta el ejemplo 1. Tapá la tabla de comprensión y armala en papel con estos datos: 4, 3, 3, 2, 4, 4, 5, 4, 3, 4 y 2. Después, las preguntas 1 y 5.',
    extra: 'Es tu primer día de estadística, el centro de la LAyGD.',
    pista: 'Decime una variable por vez (altura, código postal, cantidad de hermanos, nivel de estudios) y preguntame de qué tipo es y por qué.',
  },
  '2027-01-14': {
    area: 'Estadística',
    apunte: APUNTES.estadistica1,
    tema: 'Estadística I: media, mediana y moda, y cuál conviene',
    hacer: 'Leé los ejemplos 2 y 3. Calculá en papel la media, la mediana y la moda de los 13 tiempos, y comprobalas en Excel con PROMEDIO, MEDIANA y MODA.UNO. Después, las preguntas 2 a 4.',
    extra: 'Mañana arranca la semana 6, con los modelos exponenciales.',
    pista: 'Pedime que te explique yo cuándo conviene la media y cuándo la mediana, con un ejemplo de sueldos, y marcame los huecos.',
  },
  '2027-01-15': {
    area: 'Matemática',
    apunte: APUNTES.exponenciales,
    tema: 'Ingreso LAyGD: modelos exponenciales (1.3)',
    hacer: 'Leé el apunte hasta "Un ejemplo" y rehacé en papel el plazo fijo y el medicamento. Después, las preguntas 1 a 4. Excel y GeoGebra quedan para el lunes.',
    extra: 'Arranca la semana 6. La idea clave: el lineal suma siempre lo mismo y el exponencial multiplica siempre por lo mismo.',
    pista: 'Dame una situación por vez (un sueldo que sube, un auto que pierde valor, bacterias) y preguntame si es lineal o exponencial y cuál es el factor. No me des la fórmula.',
  },
  '2027-01-16': {
    area: 'Modelado',
    apunte: APUNTES.normalizacion,
    tema: 'Normalización I: dependencias y 1.ª forma normal',
    hacer: 'Leé el apunte hasta el "Paso 1" del ejemplo. Antes de mirarlo, armá en papel la tabla de 5 filas a partir de la planilla. Después, la pregunta 3.',
    pista: 'Mostrame una planilla mal diseñada y preguntame qué se rompe si cambio, borro o agrego un dato. Guiame con preguntas, sin darme la solución.',
  },
  '2027-01-17': {
    area: 'Matemática',
    apunte: APUNTES.cuadraticos,
    tema: 'Ingreso LAyGD: modelos cuadráticos y el vértice (1.4, día liviano)',
    hacer: 'Leé el apunte hasta "Un ejemplo" y rehacé en papel el vértice de la ganancia: tiene que darte (15, 200). Si te queda energía, la pregunta 1.',
    extra: 'Es domingo: con entender qué es el vértice, alcanza.',
    pista: 'Dame problemas cortos de ganancia o de área y preguntame hacia dónde abre la parábola y qué significa su vértice en ese problema.',
  },
  '2027-01-18': {
    area: 'Matemática',
    apunte: APUNTES.cuadraticos,
    tema: 'Ingreso LAyGD: elegir el modelo con Excel y GeoGebra (1.3 y 1.4)',
    hacer: 'Hacé en Excel y en GeoGebra los ejemplos de los dos apuntes: el medicamento (exponencial) y la ganancia (cuadrático). Después, las preguntas 2 a 4 de cuadráticos y la 5 de exponenciales.',
    extra: 'El apunte de exponenciales está en Cerebro. En GeoGebra, los decimales van con punto.',
    pista: 'Dame tablas de valores, de a una, y preguntame si son lineales, exponenciales o cuadráticas y cómo lo descubrí.',
  },
  '2027-01-19': {
    area: 'Modelado',
    apunte: APUNTES.normalizacion,
    tema: 'Normalización II: 2.ª y 3.ª forma normal',
    hacer: 'Leé los pasos 2 y 3 y "Dos trampas". Rehacé en papel las cuatro tablas finales sin mirar. Después, las preguntas 1, 2, 4 y 5.',
    extra: 'La pregunta 5 revisa tu propia base de práctica.',
    pista: 'Dame una tabla con su clave y preguntame, columna por columna, de qué depende cada una. Después pedime que la lleve a 3FN.',
  },
  '2027-01-20': {
    area: 'Estadística',
    apunte: APUNTES.estadistica2,
    tema: 'Estadística II: rango, varianza y desvío estándar',
    hacer: 'Leé el apunte hasta el ejemplo 1 y rehacé en papel la tabla de los dos colectivos. Comprobá los desvíos en Excel con DESVEST.P. Después, las preguntas 1 a 3.',
    pista: 'Pedime que te explique yo qué mide el desvío con dos grupos que tengan la misma media, y marcame los huecos.',
  },
  '2027-01-21': {
    area: 'Estadística',
    apunte: APUNTES.estadistica2,
    tema: 'Estadística II: cuartiles, diagrama de caja y valores atípicos',
    hacer: 'Leé los ejemplos 2 y 3. Calculá en papel Q1, Q3 y el RIC de los 13 tiempos, y comprobalos en Excel con CUARTIL.INC. Después, la pregunta 4 y, con "/sql", la 5.',
    extra: 'Mañana arranca la semana 7, con oferta y demanda.',
    pista: 'Dame una lista corta de datos y guiame con preguntas para encontrar los cuartiles y decidir si hay un valor atípico.',
  },
};

// Devuelve la semana del plan que contiene una fecha (o null si no hay).
function semanaDe(fecha) {
  return PLAN_SEMANAS.find(s => fecha >= s.desde && fecha <= s.hasta) || null;
}

// Arma la pregunta para estudiar un tema con Claude.
// Fijate que le pedimos que NO nos dé la respuesta enseguida: así aprendés más.
function promptEstudio(tema, pista) {
  return 'Soy principiante total y me estoy preparando para estudiar Análisis de Datos y Bases de Datos. ' +
    'Hoy quiero aprender: ' + tema + '.\n' +
    'Explicámelo en pasos cortos, con ejemplos de la vida diaria y en español rioplatense.' + (pista ? ' ' + pista : '') + '\n' +
    'Después haceme 5 preguntas de práctica, de a una, y corregime cada respuesta antes de pasar a la siguiente. ' +
    'Si me equivoco, no me des la respuesta enseguida: dame una pista primero.';
}
