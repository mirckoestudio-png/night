// ============================================================
// plan.js — tu plan de preparación (diciembre a marzo)
// ------------------------------------------------------------
// Este archivo tiene solo DATOS, nada de lógica: la app los lee para
// mostrarte qué toca hoy. Las fechas van en formato AAAA-MM-DD, que es
// el formato que usan las bases de datos (y además se ordena bien).
// ============================================================

const PLAN_SEMANAS = [
  { n: 1,  desde: '2026-12-11', hasta: '2026-12-17', foco: 'Lógica y conjuntos · Excel básico', night: 'Captura, estudio y cierre nocturno' },
  { n: 2,  desde: '2026-12-18', hasta: '2026-12-24', foco: 'Modelado de datos: entidades, relaciones y claves · Excel: BUSCARX y SUMAR.SI.CONJUNTO', night: 'Brújula 2027 y el diseño de la base de datos de Night' },
  { n: 3,  desde: '2026-12-25', hasta: '2026-12-31', foco: 'SQL I: SELECT, WHERE y ORDER BY (semana liviana por las fiestas)', night: 'Consola SQL' },
  { n: 4,  desde: '2027-01-01', hasta: '2027-01-07', foco: 'SQL II: GROUP BY y HAVING · Excel: tablas dinámicas y gráficos · GeoGebra: primeros pasos', night: 'Repaso espaciado' },
  // De la semana 5 a la 8: el cuadernillo de Matemática del ingreso a la LAyGD (UNSL).
  { n: 5,  desde: '2027-01-08', hasta: '2027-01-14', foco: 'Ingreso LAyGD, unidad 1: modelos lineales · SQL III: JOIN · Estadística descriptiva I', night: 'Desafío diario' },
  { n: 6,  desde: '2027-01-15', hasta: '2027-01-21', foco: 'Ingreso LAyGD, unidad 1: modelos exponenciales y cuadráticos · Normalización · Estadística descriptiva II', night: 'Laboratorio de tus datos' },
  { n: 7,  desde: '2027-01-22', hasta: '2027-01-28', foco: 'Ingreso LAyGD: oferta y demanda (fin de la unidad 1) y ecuaciones (unidad 2) · SQL: crear tablas y modificar datos, subconsultas y CTE · Probabilidad básica', night: 'Modo Feynman' },
  { n: 8,  desde: '2027-01-29', hasta: '2027-02-04', foco: 'Ingreso LAyGD, unidad 2: proporcionalidad, inecuaciones y sistemas de ecuaciones · Repaso de SQL', night: 'Mapa de habilidades' },
  { n: 9,  desde: '2027-02-05', hasta: '2027-02-09', foco: 'Simulacro con todo el cuadernillo · Libro "Herramientas del entorno virtual" · Dejar lista el aula virtual', night: 'Solo usarla' },
  // Del 10 de febrero al 15 de marzo: el curso de ingreso (virtual, obligatorio y eliminatorio).
  { n: 10, desde: '2027-02-10', hasta: '2027-02-16', foco: 'Curso de ingreso LAyGD (prioridad) · 15 minutos diarios de SQL y repaso', night: 'Solo usarla' },
  { n: 11, desde: '2027-02-17', hasta: '2027-02-23', foco: 'Curso de ingreso LAyGD (prioridad) · 15 minutos diarios de SQL y repaso', night: 'Solo usarla' },
  { n: 12, desde: '2027-02-24', hasta: '2027-03-02', foco: 'Curso de ingreso LAyGD (prioridad) · 15 minutos diarios de SQL y repaso', night: 'Solo usarla' },
  { n: 13, desde: '2027-03-03', hasta: '2027-03-09', foco: 'Curso de ingreso LAyGD (prioridad) · 15 minutos diarios de SQL y repaso', night: 'Solo usarla' },
  { n: 14, desde: '2027-03-10', hasta: '2027-03-15', foco: 'Cierre del curso de ingreso LAyGD (termina el 15 de marzo) · 15 minutos diarios de SQL', night: 'Solo usarla' },
  { n: 15, desde: '2027-03-16', hasta: '2027-03-21', foco: 'Descanso y transición: organizar el 1.er cuatrimestre (Cálculo I, Introducción al Álgebra y CTS) · SQL: funciones de ventana', night: 'Solo usarla' },
];

// Las etapas del plan: agrupan las semanas en la línea de tiempo de la pestaña Plan.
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
};

// Las semanas 1 a 4, día por día (hasta el 7 de enero). "area" es el tema que se elige solo en Estudiar;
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
