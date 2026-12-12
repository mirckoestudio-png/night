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
  { n: 7,  desde: '2027-01-22', hasta: '2027-01-28', foco: 'Ingreso LAyGD: oferta y demanda (fin de la unidad 1) y ecuaciones (unidad 2) · Subconsultas y CTE · Probabilidad básica', night: 'Modo Feynman' },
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

// La semana 1, día por día. "area" es el tema que se elige solo en Estudiar.
const PLAN_DIAS = {
  '2026-12-11': {
    area: 'Lógica',
    tema: 'Lógica I: proposiciones y los conectores Y, O, NO',
    hacer: 'Escribí 10 frases de tu día como proposiciones ("estudié más de una hora") y decidí si son verdaderas o falsas. Después combiná algunas con Y, O y NO y decidí el valor de cada combinación.',
    extra: 'A la noche, hacé tu primer cierre en Night.',
  },
  '2026-12-12': {
    area: 'Lógica',
    tema: 'Lógica II: tablas de verdad y el "si… entonces"',
    hacer: 'Armá a mano las tablas de verdad de Y, O y NO. Después la de "p Y (q O NO r)". Comprobalas con Claude.',
    pista: 'Incluí el condicional "si p entonces q" y por qué es verdadero cuando p es falso.',
    extra: 'Trámite del día: mandá a docdigital@undec.edu.ar los 4 documentos del paso 2 de la UNdeC: DNI frente y dorso, formulario firmado, foto 3×3 con fondo azul y copia autenticada del título. Los tildás en Carreras → UNdeC.',
  },
  '2026-12-13': {
    area: 'Lógica',
    tema: 'Repaso con la técnica Feynman (día liviano)',
    hacer: 'Sin mirar nada, explicale a Claude lo que aprendiste de lógica como si fuera para un chico de 12 años. Pedile que te marque los errores y lo que te faltó. Después mirá tu progreso en la pestaña Cerebro de Night.',
    pista: 'En vez de explicarme vos, pedime que yo te explique lógica proposicional y marcame los errores y huecos de mi explicación.',
  },
  '2026-12-14': {
    area: 'Excel',
    tema: 'Excel I: celdas, fórmulas y referencias',
    hacer: 'Hacé una planilla con tus sesiones de estudio de estos días (fecha, tema, minutos). Usá =SUMA y =PROMEDIO. Copiá una fórmula con y sin $ (por ejemplo $B$2) y mirá qué cambia.',
    extra: 'Si no tenés Excel, usá Google Sheets: es gratis y para esto sirve igual.',
    pista: 'Explicame la diferencia entre referencias relativas y absolutas con un ejemplo que pueda copiar.',
  },
  '2026-12-15': {
    area: 'Conjuntos',
    tema: 'Conjuntos I: unión, intersección y diferencia',
    hacer: 'Hacé dos listas: series o películas que viste vos y las que vio alguien cercano. Calculá la unión, la intersección y las dos diferencias. Dibujá el diagrama de Venn.',
  },
  '2026-12-16': {
    area: 'Conjuntos',
    tema: 'Conjuntos II: el puente hacia SQL',
    hacer: 'Traducí 5 preguntas a condiciones lógicas, por ejemplo "alumnos mayores de 18 Y que viven en mi ciudad". Después pedile a Claude que te muestre cómo se escribirían en SQL, solo para mirar.',
    pista: 'Mostrame cómo la lógica y los conjuntos aparecen en SQL (WHERE, AND, OR, NOT, UNION, INTERSECT), sin pretender que ya sepa SQL.',
  },
  '2026-12-17': {
    area: 'Excel',
    tema: 'Excel II: tablas, filtros, SI y formato condicional',
    hacer: 'Convertí la planilla del lunes en una tabla (Ctrl+T). Ordená y filtrá. Agregá una columna con =SI(C2>=60;"Bien";"Corto") y pintá en color los días largos con formato condicional.',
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
