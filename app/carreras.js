// ============================================================
// carreras.js — tus carreras: fechas, ingreso, materias y contactos
// ------------------------------------------------------------
// Igual que plan.js, este archivo tiene solo DATOS. La pestaña
// "Carreras" de app.js los lee y los dibuja.
// Todo sale de la carpeta estudios/ del repositorio (leído el 2026-12-11).
// Lo que no está confirmado dice "por confirmar".
// Las fechas van en formato AAAA-MM-DD.
// ============================================================

const REPO = 'https://github.com/mirckoestudio-png/night/blob/HEAD/';

// La "familia" de cada materia, para ver de un vistazo de qué es.
const FAMILIAS = {
  mat: 'Matemática',
  est: 'Estadística',
  prog: 'Programación',
  bd: 'Bases de datos',
  ia: 'Inteligencia artificial',
  comp: 'Computadoras y redes',
  inv: 'Proyecto y ética',
  ing: 'Inglés',
  opt: 'Optativa',
};

const CARRERAS = {
  laygd: {
    universidad: 'Universidad Nacional de San Luis (UNSL)',
    nombre: 'Licenciatura en Análisis y Gestión de Datos',
    resumen: 'A distancia, con actividades y exámenes sincrónicos obligatorios, con cámara y micrófono. Son 4 años y medio y 30 materias. Al aprobar 3.er año te dan el título intermedio de Analista Universitario/a en Datos.',
    estado: 'Preinscripción hecha (11/12/2026). Es tu ingreso de febrero.',
    links: [
      { texto: 'Sitio oficial', url: 'https://sites.google.com/view/laygd/' },
      { texto: 'Preinscripción (SIU Guaraní)', url: 'https://preins3vz.unsl.edu.ar/unsl' },
      { texto: 'Aulas virtuales', url: 'https://evirtual.unsl.edu.ar/' },
      { texto: 'Sitio de estudiantes (no oficial)', url: 'https://sites.google.com/view/laygd-unsl-2026/inicio' },
      { texto: 'Tus apuntes', url: 'https://github.com/mirckoestudio-png/night/tree/HEAD/estudios/LAyGD' },
    ],
    fechas: [
      { desde: '2026-11-02', que: 'Preinscripción en el SIU Guaraní', nota: 'Ya la hiciste. Guardá el formulario en PDF: en abril va firmado con la documentación.', estado: 'hecha', clase: 'ahora' },
      { desde: '2027-02-10', hasta: '2027-03-15', que: 'Curso de ingreso, a distancia', nota: 'Obligatorio y eliminatorio. Se superpone con el ingreso de la UNdeC (1 al 26/2).' },
      { desde: '2027-03-22', hasta: '2027-03-22', que: 'Empiezan las clases: CTS, Cálculo I e Introducción al Álgebra', nota: 'La facultad te inscribe sola.' },
      { desde: '2027-04-06', hasta: '2027-04-30', que: 'Documentación, en persona o por correo postal a San Luis', nota: 'Solo si aprobaste el curso. No se acepta por mail.' },
    ],
    // "id" es el nombre con el que se guarda si ya lo hiciste. No lo cambies.
    pendientes: [
                  { id: 'laygd-analitico', texto: 'Conseguir una copia del analítico legalizada por la escuela o por un escribano' },
      { id: 'laygd-libros', texto: 'Bajar los dos libros del curso de ingreso' },
      { id: 'laygd-geogebra', texto: 'Instalar GeoGebra o probarlo en el navegador' },
      { id: 'laygd-camara', texto: 'Conseguir una webcam o preparar el celular como cámara para los exámenes' },
      { id: 'laygd-practica', texto: 'Hacer la práctica con el estilo del ingreso (semanas 5 a 8 del plan)' },
      { id: 'laygd-documentacion', texto: 'Mandar la documentación a San Luis (del 6 al 30 de abril)' },
    ],
    ingreso: {
      etiqueta: 'Curso de ingreso, a distancia',
      titulo: 'Apoyo en matemática y herramientas del entorno virtual',
      parrafos: [
        'Es obligatorio y eliminatorio, y no se puede pedir equivalencia. Hay videos, una tutoría sincrónica por semana (no obligatoria) y foros de consulta por unidad. Se trabaja con Excel y GeoGebra.',
      ],
      bloques: [
        { titulo: 'Unidad 1: modelos funcionales', items: [
          'Qué es un modelo funcional: una fórmula que dice cómo cambia una cantidad según otra',
          'Modelos lineales: crecen siempre lo mismo y su gráfico es una recta',
          'Modelos exponenciales: crecen o decrecen multiplicando, como el interés compuesto',
          'Modelos cuadráticos: la parábola y su vértice, que es el máximo o el mínimo',
          'Oferta y demanda, y estimar cómo se comporta una variable a partir de datos',
        ] },
        { titulo: 'Unidad 2: ecuaciones e inecuaciones', items: [
          'Pasar un enunciado en palabras a una ecuación',
          'Ecuaciones equivalentes, y qué operaciones pueden "romper" una ecuación',
          'Proporcionalidad: regla de tres directa, inversa y compuesta',
          'Inecuaciones y sistemas de ecuaciones',
        ] },
        { titulo: 'Cómo se evalúa (según estudiantes de 2026)', items: [
          'Cuestionarios del aula virtual: opción múltiple, verdadero o falso, completar y clasificar gráficos',
          'Pesa mucho saber si dos ecuaciones son equivalentes y pasar un enunciado a ecuación',
          'Un problema a desarrollar: describir datos que cambian en el tiempo, hacer un pronóstico y justificarlo',
        ] },
      ],
      links: [
        { texto: 'Libro de Matemática', url: 'https://drive.google.com/file/d/1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ/view' },
        { texto: 'Herramientas del entorno virtual', url: 'https://drive.google.com/file/d/1z4cT8UkN54WIH5XRcU70rk_d93Lu08j9/view' },
        { texto: 'Práctica con el estilo del ingreso', url: REPO + 'estudios/LAyGD/ingreso/practica/2026-12-11_preguntas-estilo-ingreso.md' },
      ],
    },
    planes: [{
      id: 'laygd', texto: 'LAyGD',
      fuente: 'Plan OCS N.° 27/22. De 1.º a 3.er año sale de los programas 2025. De 4.º y 5.º no hay programa: se explica solo por el nombre, por confirmar. "Regularizada" quiere decir cursada, con el final pendiente; "aprobada", con el final aprobado.',
      bloques: [
        { titulo: '1.er año', materias: [
          { n: 1, nombre: 'Ciencia, Tecnología y Sociedad', cuando: '1.er cuatrimestre · 7 h por semana', familia: 'inv', trata: 'Qué es la ciencia, cómo se investiga y el uso ético de los datos: privacidad y quién puede usar qué. Lectura y trabajos en grupo.', req: 'aprobar el ingreso' },
          { n: 2, nombre: 'Introducción al Álgebra', cuando: '1.er cuatrimestre · 7 h por semana', familia: 'mat', trata: 'Lógica (verdadero o falso, "si… entonces"), combinatoria, vectores, rectas y planos, y sistemas de ecuaciones. La lógica es la que empezaste en la semana 1 de Night.', req: 'aprobar el ingreso' },
          { n: 3, nombre: 'Cálculo I', cuando: '1.er cuatrimestre · 7 h por semana', familia: 'mat', trata: 'Modelos de crecimiento, límites, derivadas (cuánto cambia algo y dónde está su máximo) e integrales (acumular y calcular áreas).', req: 'aprobar el ingreso' },
          { n: 4, nombre: 'Álgebra Matricial', cuando: '2.º cuatrimestre · 7 h por semana', familia: 'mat', trata: 'Matrices: tablas de números con las que se hacen cuentas. Determinantes, espacios vectoriales y autovalores. Es la base matemática del aprendizaje automático.', req: 'regularizadas 2 y 3' },
          { n: 5, nombre: 'Elementos de Programación', cuando: '2.º cuatrimestre · 6 h por semana', familia: 'prog', trata: 'Python desde cero: variables, if, while y for, listas, diccionarios, funciones y archivos.', req: 'regularizada 2' },
          { n: 6, nombre: 'Introducción al Análisis y Gestión de Datos', cuando: '2.º cuatrimestre · 6 h por semana', familia: 'est', trata: 'Estadística descriptiva: tablas de frecuencia, gráficos, media, mediana y desvío. También la distribución normal, el muestreo y la regresión lineal.', req: 'regularizadas 2 y 3' },
        ] },
        { titulo: '2.º año', materias: [
          { n: 7, nombre: 'Laboratorio de Datos', cuando: '1.er cuatrimestre · 6 h por semana', familia: 'bd', trata: 'Limpiar datos, análisis exploratorio, bases de datos relacionales y SQL (CREATE TABLE, INSERT, SELECT, GROUP BY y HAVING) y tableros de gráficos. Todo el cuatrimestre con un mismo conjunto de datos.', req: 'regularizadas 5 y 6; aprobadas 2 y 3' },
          { n: 8, nombre: 'Probabilidad Aplicada', cuando: '1.er cuatrimestre · 6 h por semana', familia: 'est', trata: 'Contar casos, probabilidad condicional, teorema de Bayes, variables aleatorias, distribuciones binomial, de Poisson y normal, y el teorema central del límite.', req: 'regularizadas 5 y 6; aprobadas 2 y 3' },
          { n: 9, nombre: 'Modelos Paramétricos', cuando: '1.er cuatrimestre · 6 h por semana', familia: 'est', trata: 'Intervalos de confianza y pruebas de hipótesis: decidir con datos si una diferencia es real o casualidad. Correlación y regresión, con software.', req: 'regularizadas 4 y 6; aprobadas 2 y 3' },
          { n: 10, nombre: 'Inglés', cuando: 'Anual', familia: 'ing', trata: 'No se leyó el programa.', req: 'regularizadas 1, 2 y 3' },
          { n: 11, nombre: 'Técnicas de Muestreo', cuando: '2.º cuatrimestre · 5 h por semana', familia: 'est', trata: 'Cómo elegir una muestra que represente a toda la población: aleatoria, sistemática, por estratos o por grupos. Encuestas y censos.', req: 'regularizadas 4 y 6; aprobadas 2 y 3' },
          { n: 12, nombre: 'Modelos No Paramétricos', cuando: '2.º cuatrimestre · 6 h por semana', familia: 'est', trata: 'Pruebas para cuando los datos no siguen la "campana" normal: ji cuadrado, Wilcoxon, Mann-Whitney, Kruskal-Wallis y Spearman.', req: 'regularizada 9; aprobadas 4 y 6' },
          { n: 13, nombre: 'Cálculo II', cuando: '2.º cuatrimestre · 7 h por semana', familia: 'mat', trata: 'Cálculo con varias variables: derivadas parciales, gradiente, optimización e integrales dobles y triples.', req: 'regularizada 8; aprobadas 2 y 3' },
          { n: 14, nombre: 'Taller Integrador I', cuando: '2.º cuatrimestre · 2 h por semana', familia: 'inv', trata: 'Diseñar una investigación: problema, objetivos, marco teórico y metodología, con normas APA. Solo se aprueba por promoción.', req: 'regularizadas 8 y 9; aprobadas 4 y 6' },
        ] },
        { titulo: '3.er año (título de Analista Universitario/a en Datos)', materias: [
          { n: 15, nombre: 'Análisis de Datos I', cuando: '1.er cuatrimestre · 6 h por semana', familia: 'est', trata: 'Integra estadística descriptiva, probabilidad, distribuciones y regresión, en formato taller, con datos abiertos, Excel, GeoGebra e IA.', req: 'regularizadas 12 y 13; aprobadas 8 y 10' },
          { n: 16, nombre: 'Estimación Bayesiana', cuando: '1.er cuatrimestre · 6 h por semana', familia: 'est', trata: 'Actualizar lo que creés cuando llegan datos nuevos (Bayes). Simulación Monte Carlo, en R o Python.', req: 'regularizadas 12 y 13; aprobadas 8 y 9' },
          { n: 17, nombre: 'Datos Categóricos', cuando: '1.er cuatrimestre · 6 h por semana', familia: 'est', trata: 'Datos que son categorías (sí o no, una marca): tablas de contingencia, odds ratio, regresión logística (predecir un sí o un no) y de Poisson (predecir conteos).', req: 'regularizadas 12 y 13; aprobadas 8 y 9' },
          { n: 18, nombre: 'Análisis de Datos II', cuando: '2.º cuatrimestre · 6 h por semana', familia: 'est', trata: 'Inferencia con datos reales de ciencias sociales y salud, bootstrap y comparaciones múltiples, con R, Python o Jamovi. Solo se aprueba por promoción.', req: 'regularizadas 15 y 17; aprobadas 12 y 13' },
          { n: 19, nombre: 'Modelos y Simulación', cuando: '2.º cuatrimestre · 6 h por semana', familia: 'prog', trata: 'Simular con la computadora: números aleatorios, Monte Carlo, y cargar datos desde archivos y APIs con programas cortos. El proyecto final se hace en parejas.', req: 'regularizadas 5 y 13; aprobadas 12 y 14' },
          { n: 20, nombre: 'Taller Integrador II', cuando: '2.º cuatrimestre · 2 h por semana', familia: 'inv', trata: 'Empezar el trabajo final de la carrera.', req: 'regularizadas 15 y 17; aprobadas 12 y 13' },
        ] },
        { titulo: '4.º año (sin programa)', materias: [
          { n: 21, nombre: 'Descripción y Modelización de Datos', cuando: '1.er cuatrimestre', familia: 'est', trata: 'Por el nombre: describir conjuntos de datos y armar modelos que los expliquen.', req: 'regularizadas 18 y 19; aprobadas 15 y 17' },
          { n: 22, nombre: 'Optativa I', cuando: '1.er cuatrimestre', familia: 'opt', trata: 'Una materia que elegís. La lista no está publicada.', req: 'regularizadas 18 y 19; aprobadas 15 y 16' },
          { n: 23, nombre: 'Análisis Multivariado', cuando: '1.er cuatrimestre', familia: 'est', trata: 'Por el nombre: analizar muchas variables a la vez. Por ejemplo, agrupar clientes parecidos.', req: 'regularizadas 18 y 19; aprobadas 15 y 17' },
          { n: 24, nombre: 'Series de Tiempo', cuando: '2.º cuatrimestre', familia: 'est', trata: 'Por el nombre: datos que cambian con el tiempo, y pronósticos (como el problema del ingreso).', req: 'regularizadas 21 y 23; aprobadas 19 y 20' },
          { n: 25, nombre: 'Optativa II', cuando: '2.º cuatrimestre', familia: 'opt', trata: 'Una materia que elegís. La lista no está publicada.', req: 'regularizadas 21 y 23; aprobadas 18 y 19' },
          { n: 26, nombre: 'Diseño de Experimentos', cuando: '2.º cuatrimestre', familia: 'est', trata: 'Por el nombre: cómo armar un experimento para que la conclusión sea válida.', req: 'regularizadas 21 y 23; aprobadas 18 y 20' },
          { n: 27, nombre: 'Construcción Teórico-Metodológica del Trabajo Final', cuando: '2.º cuatrimestre', familia: 'inv', trata: 'Preparar el proyecto del trabajo final.', req: 'regularizadas 21 y 23; aprobadas 18 y 20' },
        ] },
        { titulo: '5.º año (un cuatrimestre, sin programa)', materias: [
          { n: 28, nombre: 'Optativa III', familia: 'opt', trata: 'Una materia que elegís. La lista no está publicada.', req: 'regularizada 27' },
          { n: 29, nombre: 'Optativa IV', familia: 'opt', trata: 'Una materia que elegís. La lista no está publicada.', req: 'regularizadas 25 y 27; aprobadas 23 y 24' },
          { n: 30, nombre: 'Trabajo Final Integrador', familia: 'inv', trata: 'El trabajo final de la carrera.', req: 'regularizadas 21 a 27; aprobadas 1 a 29' },
        ] },
      ],
    }],
    contacto: {
      mails: [
        { para: 'Consultas, preinscripción e ingreso (con nombre completo, DNI y fecha de nacimiento)', mail: 'laygd.unsl@gmail.com' },
        { para: 'Documentación del ingreso', mail: 'ingreso.fmn@gmail.com' },
        { para: 'Usuario y contraseña del aula virtual', mail: 'evirtual.unsl@gmail.com' },
        { para: 'Estudiantes y SIU Guaraní', mail: 'alumnos.fmn@gmail.com' },
        { para: 'Consultas de la cursada', mail: 'diracademicafmn@gmail.com' },
        { para: 'Equivalencias', mail: 'equivalencia.fmn@gmail.com' },
      ],
      notas: [
        'Teléfono: (0266) 4520300, interno 5131.',
        'Dónde va la documentación: Departamento de Estudiantes de la FCFMyN, Ejército de los Andes 950, 2.° piso, D5700HHW, San Luis.',
      ],
    },
  },

  undec: {
    universidad: 'Universidad Nacional de Chilecito (UNdeC) · Escuela de Ingeniería',
    nombre: 'Tecnicaturas en Ciencia de Datos y en Desarrollo Web',
    resumen: 'Dos tecnicaturas universitarias 100 % a distancia, de 2 años y 16 materias cada una. Comparten 5 materias, entre ellas Bases de Datos I (SQL) y II (NoSQL).',
    alerta: 'Te toca el curso de ingreso de febrero (del 1 al 26/2). La web lo da como presencial en Chilecito: falta confirmar si para las carreras a distancia es virtual.',
    estado: 'Te preinscribiste en las dos el 4/9/2026, un día después de que abrió la preinscripción, y ya tenés acceso al campus. Los cupos se completaron después.',
    links: [
      { texto: 'Curso de ingreso', url: 'https://www.undec.edu.ar/curso-de-ingreso/' },
      { texto: 'Ciencia de Datos', url: 'https://www.undec.edu.ar/tecnicatura-universitaria-en-ciencia-de-datos/' },
      { texto: 'Desarrollo Web', url: 'https://www.undec.edu.ar/tecnicatura-universitaria-en-desarrollo-web/' },
      { texto: 'Guía del ingreso, explicada', url: REPO + 'estudios/UNdeC/ingreso/guia-del-ingreso.md' },
      { texto: 'Tus apuntes', url: 'https://github.com/mirckoestudio-png/night/tree/HEAD/estudios/UNdeC' },
    ],
    fechas: [
      { desde: '2026-09-03', que: 'Preinscripción 2027: formulario y documentación digital', nota: 'Te preinscribiste el 4/9. Falta mandar la documentación a docdigital@undec.edu.ar (paso 2).', estado: 'hecha', clase: 'ahora' },
      { desde: '2026-09-28', hasta: '2026-10-30', que: 'Curso de ingreso virtual, asincrónico', nota: 'No lo hiciste: te toca el de febrero.' },
      { desde: '2027-02-01', hasta: '2027-02-26', que: 'Curso de ingreso de febrero: es el tuyo', nota: 'La web lo da como presencial en Chilecito. Falta confirmar si para las carreras a distancia es virtual. Se superpone con el ingreso de la LAyGD.' },
    ],
    pendientes: [
      // Paso 2 de la preinscripción: los 4 documentos y el envío (para el 12/12).
      { id: 'undec-doc-dni', texto: 'Documento 1: escanear el DNI, frente y dorso' },
      { id: 'undec-doc-formulario', texto: 'Documento 2: imprimir el formulario de preinscripción, firmarlo y escanearlo' },
      { id: 'undec-doc-foto', texto: 'Documento 3: una foto 3×3 con fondo azul, en digital' },
      { id: 'undec-doc-titulo', texto: 'Documento 4: escanear la copia autenticada del título (o la constancia de título en trámite)' },
      { id: 'undec-preinscripcion', texto: 'Mandar los 4 archivos a docdigital@undec.edu.ar (paso 2)' },
      { id: 'undec-mail', texto: 'Mandar el mail de consultas a infoingreso@undec.edu.ar, con copia a tecsistemas@undec.edu.ar' },
      { id: 'undec-ingreso', texto: 'Averiguar si el ingreso de febrero es virtual para las carreras a distancia' },
      { id: 'undec-campus', texto: 'Revisar en el campus si ya hay un aula del curso de ingreso 2027' },
      { id: 'undec-modulo', texto: 'Preguntar si el módulo disciplinar es Matemática, Lógica o los dos' },
            { id: 'undec-decidir', texto: 'Decidir si hacés una tecnicatura, las dos o ninguna, con las horas a la vista' },
    ],
    ingreso: {
      etiqueta: 'Curso de ingreso',
      titulo: 'No es un examen: es un curso con un trabajo integrador',
      parrafos: [
        'Es obligatorio. Tiene un módulo disciplinar de la carrera (6 h por semana, 36 h en total) y el módulo Introducción a la Vida Universitaria (4 h por semana, 24 h en total). Se aprueba con un trabajo integrador.',
        'Los cuadernillos son los de la Escuela de Ingeniería. Que sean los de tus carreras es muy probable, pero está por confirmar.',
      ],
      bloques: [
        { titulo: 'Matemática (36 páginas)', items: [
          'Los tipos de números y para qué sirve cada uno',
          'Potencias, raíces, valor absoluto y la regla de los signos',
          'Divisibilidad, números primos, MCD y mcm',
          'Operaciones combinadas, fracciones y racionalización',
        ] },
        { titulo: 'Lógica (26 páginas): en realidad, resolución de problemas', items: [
          'Pensamiento computacional: descomponer un problema, encontrar patrones y escribir los pasos (un algoritmo)',
          'Sucesiones y razonamiento abstracto',
          'Lenguaje algebraico: problemas de edades y sistemas de dos ecuaciones',
          'Acertijos',
        ] },
        { titulo: 'Introducción a la Vida Universitaria', items: [
          'La UNdeC y el reglamento de alumnos',
          'Aula virtual, plan de estudios y SIU Guaraní',
          'Ser estudiante universitario',
          'Técnicas de estudio: resúmenes, apuntes y organización del tiempo',
        ] },
      ],
      links: [
        { texto: 'Cuadernillo de Matemática', url: 'https://drive.google.com/file/d/1o7X_kMkdw4lMEDInC9K7J3uf5fWhsVik/view' },
        { texto: 'Cuadernillo de Lógica', url: 'https://drive.google.com/file/d/167SxUCRNyFJwFHTAEHCaSY_5nGGnBUKq/view' },
        { texto: 'Vida Universitaria', url: 'https://drive.google.com/file/d/1s01hn_huJtbp9SFoTAsQGA0-ZAVtSqdb/view' },
      ],
    },
    planes: [
      { id: 'datos', texto: 'Ciencia de Datos',
        fuente: 'Plan 014/24, según la ordenanza y el plan publicado en 2026. Casi todas las materias son de 6 h por semana.',
        bloques: [
          { titulo: '1.er año, 1.er cuatrimestre', materias: [
            { nombre: 'Cálculo', familia: 'mat', trata: 'Números reales, funciones, límites, derivadas e integrales.' },
            { nombre: 'Álgebra', familia: 'mat', trata: 'Vectores, rectas y planos, sistemas de ecuaciones, matrices, determinantes, espacios vectoriales y valores propios.' },
            { nombre: 'Algoritmos y Estructuras de Datos', cuando: 'Igual en las dos tecnicaturas', familia: 'prog', trata: 'Resolver problemas con algoritmos, tipos de datos, estructuras de control, funciones, recursividad y estructuras de datos.' },
            { nombre: 'Probabilidad y Estadística', familia: 'est', trata: 'Tablas y gráficos, medidas descriptivas, probabilidad, variables aleatorias, estimación, regresión y correlación.' },
          ] },
          { titulo: '1.er año, 2.º cuatrimestre', materias: [
            { nombre: 'Bases de Datos I', cuando: 'Igual en las dos tecnicaturas', familia: 'bd', trata: 'Diseño de bases de datos, SQL y bases relacionales.' },
            { nombre: 'Infraestructura para Ciencia de Datos', familia: 'bd', trata: 'Almacenamiento, seguridad y gobierno de datos, automatización y la nube.' },
            { nombre: 'Ciencia de Datos', familia: 'ia', trata: 'Limpiar y transformar datos, datos faltantes, normalizar y una introducción al aprendizaje automático.' },
            { nombre: 'Ética y Legislación', cuando: 'Igual en las dos tecnicaturas', familia: 'inv', trata: 'Derecho, ética profesional, delitos informáticos, propiedad intelectual y protección de datos personales.' },
          ] },
          { titulo: '2.º año, 1.er cuatrimestre', materias: [
            { nombre: 'Bases de Datos II', cuando: 'Igual en las dos tecnicaturas. Anual en el plan 2026; 1.er cuatrimestre según la ordenanza', familia: 'bd', trata: 'NoSQL y NewSQL: bases documentales, en memoria y de grafos.' },
            { nombre: 'Aprendizaje Automático', familia: 'ia', trata: 'Modelos que aprenden de los datos: clasificación, regresión y agrupamiento.' },
            { nombre: 'Visualización de Datos', familia: 'ia', trata: 'Gráficos, tableros y contar historias con datos.' },
            { nombre: 'Redes Neuronales', cuando: 'Falta en el plan 2026, que repite Visualización; la ordenanza la confirma', familia: 'ia', trata: 'Cómo funciona una red neuronal.' },
          ] },
          { titulo: '2.º año, 2.º cuatrimestre', materias: [
            { nombre: 'Procesamiento de Imágenes y Visión por Computadora', familia: 'ia', trata: 'Que la computadora "vea": filtros y detección de objetos.' },
            { nombre: 'Aprendizaje Profundo', familia: 'ia', trata: 'Redes neuronales grandes, con TensorFlow y PyTorch.' },
            { nombre: 'Procesamiento del Lenguaje Natural', familia: 'ia', trata: 'Que la computadora entienda texto. De ahí salen modelos como BERT o GPT.' },
            { nombre: 'Taller Integrador', cuando: 'Igual en las dos tecnicaturas', familia: 'inv', trata: 'Un proyecto completo, de punta a punta.' },
          ] },
        ] },
      { id: 'web', texto: 'Desarrollo Web',
        fuente: 'Plan 013/24, según la ordenanza y el plan publicado en 2026. Casi todas las materias son de 6 h por semana.',
        bloques: [
          { titulo: '1.er año, 1.er cuatrimestre', materias: [
            { nombre: 'Matemática I', familia: 'mat', trata: 'Números reales y complejos, ecuaciones, desigualdades, polinomios, vectores, matrices, determinantes, sistemas de ecuaciones y funciones.' },
            { nombre: 'Algoritmos y Estructuras de Datos', cuando: 'Igual en las dos tecnicaturas', familia: 'prog', trata: 'Resolver problemas con algoritmos, tipos de datos, estructuras de control, funciones, recursividad y estructuras de datos.' },
            { nombre: 'Inglés', familia: 'ing', trata: 'Leer textos técnicos: estrategias de lectura y gramática.' },
            { nombre: 'Sistemas I', familia: 'inv', trata: 'Ingeniería de software: cómo se planifica y diseña un sistema, requerimientos y gestión de proyectos.' },
          ] },
          { titulo: '1.er año, 2.º cuatrimestre', materias: [
            { nombre: 'Bases de Datos I: Relacional', cuando: 'Igual en las dos tecnicaturas', familia: 'bd', trata: 'Diseño de bases de datos, SQL, bases relacionales y espaciales.' },
            { nombre: 'Programación Orientada a Objetos', familia: 'prog', trata: 'Clases, herencia, polimorfismo y manejo de errores.' },
            { nombre: 'Arquitectura de Computadoras', familia: 'comp', trata: 'Cómo funciona una computadora por dentro: CPU, memoria y buses.' },
            { nombre: 'Ética y Legislación', cuando: 'Igual en las dos tecnicaturas', familia: 'inv', trata: 'Derecho, ética profesional, delitos informáticos, propiedad intelectual y protección de datos personales.' },
          ] },
          { titulo: '2.º año, 1.er cuatrimestre', materias: [
            { nombre: 'Bases de Datos II: No Relacional', cuando: 'Igual en las dos tecnicaturas', familia: 'bd', trata: 'NoSQL y NewSQL: bases documentales, en memoria y de grafos.' },
            { nombre: 'Sistemas Operativos', familia: 'comp', trata: 'Procesos, memoria, archivos y seguridad.' },
            { nombre: 'Diseño de Aplicaciones Web I', familia: 'prog', trata: 'Patrones de diseño y frameworks de backend, la parte del servidor.' },
            { nombre: 'Tecnología de Comunicaciones', cuando: 'La ordenanza la pone acá; el plan 2026, en el 2.º cuatrimestre', familia: 'comp', trata: 'Redes, protocolos y transmisión de datos.' },
          ] },
          { titulo: '2.º año, 2.º cuatrimestre', materias: [
            { nombre: 'Diseño de Aplicaciones Web II', familia: 'prog', trata: 'Frontend (lo que ve el usuario), frameworks y consumo de APIs.' },
            { nombre: 'Seguridad y Testing en Aplicaciones Web', familia: 'comp', trata: 'Ataques comunes (SQL Injection, XSS, CSRF), código seguro y tests.' },
            { nombre: 'Desarrollo Móvil', familia: 'prog', trata: 'Aplicaciones para celular.' },
            { nombre: 'Taller Integrador', cuando: 'Igual en las dos tecnicaturas', familia: 'inv', trata: 'Un proyecto completo, de punta a punta.' },
          ] },
        ] },
    ],
    contacto: {
      mails: [
        { para: 'Ingreso y preinscripción', mail: 'infoingreso@undec.edu.ar' },
        { para: 'Documentación de las carreras a distancia', mail: 'docdigital@undec.edu.ar' },
        { para: 'Coordinación de las dos tecnicaturas', mail: 'tecsistemas@undec.edu.ar' },
      ],
      notas: [
        'Teléfono de ingreso: 03825-427205, interno 2113.',
        'Coordinación: 03825-427205 o 427209, internos 2107 y 2108.',
      ],
    },
  },
};

// La comparación de las tres carreras (de estudios/comun/mapa-de-materias.md).
const COMPARAR = {
  carreras: [
    ['LAyGD (UNSL)', '4 años y medio, 30 materias', 'Estadística y matemática para sacar conclusiones confiables de los datos. A los 3 años, título intermedio'],
    ['Ciencia de Datos (UNdeC)', '2 años, 16 materias', 'Más corta y práctica: bases de datos, aprendizaje automático e inteligencia artificial'],
    ['Desarrollo Web (UNdeC)', '2 años, 16 materias', 'Programar páginas web y aplicaciones para celular'],
  ],
  familias: [
    ['Matemática', 'Introducción al Álgebra, Cálculo I, Álgebra Matricial, Cálculo II', 'Cálculo, Álgebra', 'Matemática I'],
    ['Estadística', '13 materias, de Introducción al AyGD a Diseño de Experimentos', 'Probabilidad y Estadística', '—'],
    ['Programación', 'Elementos de Programación (Python), Modelos y Simulación', 'Algoritmos y Estructuras de Datos', 'Algoritmos, Programación Orientada a Objetos, Aplicaciones Web I y II, Desarrollo Móvil'],
    ['Bases de datos', 'Laboratorio de Datos (SQL básico)', 'Bases de Datos I (SQL) y II (NoSQL), Infraestructura', 'Bases de Datos I y II'],
    ['Inteligencia artificial', '— (quizás en las optativas)', 'Ciencia de Datos, Aprendizaje Automático, Redes Neuronales, Aprendizaje Profundo, Imágenes, Lenguaje Natural, Visualización', '—'],
    ['Computadoras y redes', '—', '—', 'Arquitectura, Sistemas Operativos, Comunicaciones, Seguridad y Testing'],
    ['Proyecto y ética', 'CTS, Talleres Integradores I y II, Trabajo Final', 'Ética y Legislación, Taller Integrador', 'Ética y Legislación, Sistemas I, Taller Integrador'],
    ['Inglés', 'Inglés (anual)', '—', 'Inglés'],
  ],
  parecidas: [
    ['Cálculo I', 'Cálculo', 'Funciones, límites, derivadas e integrales'],
    ['Introducción al Álgebra y Álgebra Matricial', 'Álgebra', 'Vectores, rectas, planos, sistemas, matrices y autovalores'],
    ['Introducción al AyGD y Probabilidad Aplicada', 'Probabilidad y Estadística', 'Tablas, medidas descriptivas, probabilidad, estimación y regresión'],
    ['Laboratorio de Datos', 'Bases de Datos I', 'Bases relacionales y SQL. La de la UNdeC es más completa'],
    ['Ciencia, Tecnología y Sociedad', 'Ética y Legislación', 'El uso ético de los datos'],
  ],
  notasParecidas: [
    'Si cursás las dos, el primer año se refuerza solo: estudiás los mismos temas dos veces. Igual son dos cursadas, con dos exámenes y dos horarios.',
    'Si se puede pedir equivalencia entre universidades está por confirmar. En la LAyGD, las equivalencias son solo para las materias 1 a 13.',
  ],
  meta: [
    'La LAyGD te da la estadística, la parte más difícil de aprender por tu cuenta, y el título de grado. En bases de datos tiene solo SQL básico.',
    'Ciencia de Datos (UNdeC) te da las bases de datos en serio, con SQL y NoSQL, más la parte de inteligencia artificial.',
    'Desarrollo Web (UNdeC) comparte las dos materias de bases de datos, pero el resto es programar aplicaciones. Para tu meta, es la que menos suma.',
  ],
  horas: [
    ['21 h', 'LAyGD, 1.er cuatrimestre'],
    ['22 a 24 h', 'cada tecnicatura'],
    ['unas 45 h', 'LAyGD y una tecnicatura'],
  ],
  notaHoras: 'Por semana y sin contar tu estudio por tu cuenta. Las tres juntas pasan de 65 h: conviene decidirlo antes de marzo.',
};

// ------------------------------------------------------------
// DOCUMENTOS: acceso directo a todo lo que hay en los sitios de
// cada carrera (revisado el 2026-12-11).
// - fuente: 'oficial' (de la universidad), 'estudiantes' (del sitio de
//   estudiantes de la LAyGD, que NO es oficial) o 'tuyo' (tus apuntes).
// - tipo: pdf, video, carpeta, pagina, doc, presentacion.
// - Un documento puede tener su propia fuente, distinta de la del grupo.
// Los libros con derechos de autor que hay en esas carpetas
// (Stewart, Sullivan, Spiegel, Anton, Aguilar, etc.) no se listan a propósito.
// ------------------------------------------------------------
const archivo = id => 'https://drive.google.com/file/d/' + id + '/view';
const carpeta = id => 'https://drive.google.com/drive/folders/' + id;
const OFICIAL_LAYGD = 'https://sites.google.com/view/laygd/';
const ESTUDIANTES = 'https://sites.google.com/view/laygd-unsl-2026/';
const sitio = nombre => 'https://sites.google.com/view/' + nombre + '/p%C3%A1gina-principal';

const FUENTES = {
  oficial: 'Oficial',
  estudiantes: 'Sitio de estudiantes (no oficial)',
  tuyo: 'Tus apuntes',
};
const TIPOS = {
  pdf: 'PDF', video: 'Video', carpeta: 'Carpeta', pagina: 'Página',
  doc: 'Documento', presentacion: 'Presentación',
};

const DOCUMENTOS = {
  laygd: [
    { grupo: 'Para empezar: lo más útil para el ingreso', fuente: 'estudiantes', items: [
      { texto: 'Libro de Matemática del ingreso 2027', url: archivo('1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ'), tipo: 'pdf', fuente: 'oficial', nota: 'Es el que tenés que estudiar. Lo publica la carrera.' },
      { texto: 'Herramientas del entorno virtual 2027', url: archivo('1z4cT8UkN54WIH5XRcU70rk_d93Lu08j9'), tipo: 'pdf', fuente: 'oficial', nota: 'Cómo usar el campus virtual (Moodle), el SIU Guaraní y las clases por Zoom o Meet. No trae Excel.' },
      { texto: 'Modelo de examen 1', url: archivo('1Nn3ajvQqh0ZpofnU6-ron4Uc9xWeo0Ph'), tipo: 'pdf', nota: 'De un ingreso anterior (2024).' },
      { texto: 'Modelo de examen 2', url: archivo('12WFiMXyxfLkjFi7sg3xVXN7hDpeyIxS9'), tipo: 'pdf', nota: 'De un ingreso anterior (2024).' },
      { texto: 'Problema a desarrollar de la Unidad 1, resuelto', url: archivo('1-UUDa2DkHOY1Seao1p-LFAphuTB_Ttn2'), tipo: 'pdf', nota: 'El tipo de problema con datos y pronóstico que toman.' },
      { texto: 'Preguntas frecuentes del ingreso', url: archivo('1edDpSGCI9vHIy9WGpNetLTMOnp6mlzgC'), tipo: 'doc' },
    ] },
    { grupo: 'Ingreso: exámenes de años anteriores', fuente: 'estudiantes', items: [
      { texto: 'Carpeta con los exámenes de 2025', url: carpeta('1ObINFY0Pi5vWkHoCSYWtBK6CxRvbqCvs'), tipo: 'carpeta' },
      { texto: 'Carpeta con los exámenes de 2024', url: carpeta('1S_H5fyDeNW0LSfva1DW5eZo5R20amPYQ'), tipo: 'carpeta' },
      { texto: 'Resolución del TPE 2 (2025)', url: archivo('1Ueg0K-i8fAehwuhcswB1ZjJsFlPKn9jH'), tipo: 'pdf', nota: 'TPE: trabajo práctico evaluativo.' },
      { texto: 'TPE de las dos unidades, resuelto (2024)', url: archivo('1WH4bneOGdoTedxLanPagchVxu6tyrNh7'), tipo: 'pdf' },
      { texto: 'Examen 1 de la Unidad 2, turno 18 h (2024)', url: archivo('1b1uyNN1AvSHLzQzgUAzNMwmD8uohrNrR'), tipo: 'pdf' },
      { texto: 'Examen 1 de la Unidad 2, turno 20 h, resuelto (2024)', url: archivo('1CahzrJC535OYjEbPswRds49VG6ls81oU'), tipo: 'pdf' },
      { texto: 'Examen 2 de la Unidad 2, turno 18 h, resuelto (2024)', url: archivo('1_KqrkzD1OX0upgFCWz6qy8HeOrxH6-GE'), tipo: 'pdf' },
      { texto: 'Evaluación de la Unidad 2 (2024)', url: archivo('1DYAEge0gQFpVfvmgbZP11WzW6JLfEC1k'), tipo: 'pdf' },
      { texto: 'Trabajo práctico de la Unidad 2', url: archivo('1hi9Fhj53Pg-zwbmKEUX7VhoySseK3I2D'), tipo: 'pdf' },
      { texto: 'Tarea autoevaluativa de la Unidad 1', url: sitio('tarea-autoevaluativa-unidad'), tipo: 'pagina', nota: 'Las preguntas del cuestionario, en capturas.' },
      { texto: 'Tarea autoevaluativa de la Unidad 2', url: sitio('tareaautoevaluativaunidad2'), tipo: 'pagina' },
      { texto: 'Carpeta de prácticas y autoevaluaciones', url: carpeta('1voLKhUETyO7ZJ5daYcg2rHS_L74FQmBT'), tipo: 'carpeta' },
    ] },
    { grupo: 'Ingreso: guías y repaso', fuente: 'estudiantes', items: [
      { texto: 'Guía de Matemática para ingresantes (edición 2023)', url: archivo('1vzDZBAp9FkkGyycvL4Qh0_4McF-Xez0v'), tipo: 'pdf', nota: 'El libro oficial de un año anterior.' },
      { texto: 'Guía de Matemática, versión alternativa', url: archivo('1vkIRW6DWudK12GmUibREHTuWYF6Ff3no'), tipo: 'pdf', nota: 'La armaron estudiantes: más explicada.' },
      { texto: 'Libro de Matemática para ingresantes (edición más vieja)', url: archivo('1eiT3nWpihzod8ChaCnPZVTKi2hu5WNav'), tipo: 'pdf' },
      { texto: 'Guía de Matemática, en página web', url: sitio('guia-de-matematica'), tipo: 'pagina' },
      { texto: 'Apunte de funciones (agosto 2024)', url: archivo('1o_TWATAOcMsE8CNJN9dhlWJbCWnK4je4'), tipo: 'pdf' },
      { texto: 'Carpeta de repaso (con ejercicios de matemática)', url: carpeta('1AEfaetofGoeUWwzz4-jsuhG06lhjdbxK'), tipo: 'carpeta' },
    ] },
    { grupo: 'Ingreso: clases grabadas y videos', fuente: 'estudiantes', items: [
      { texto: 'Carpeta con las clases del ingreso de febrero de 2026', url: carpeta('1AkU0M_X9ZguJtG5YnUqdXzcKXw5xE_F_'), tipo: 'carpeta' },
      { texto: 'Clase 2 (20/2/2026)', url: archivo('1geRnZusgpPctpWwIZC_eAqGGTvSp4k6t'), tipo: 'video' },
      { texto: 'Clase 2, aulas 18 y 19', url: archivo('1YlcoIwJO1YZR7LywDTPsVo3VHALVHZEw'), tipo: 'video' },
      { texto: 'Clase 3 (26/2/2026)', url: archivo('1Pn_RlU5Zj848t9jl2kkWBTTjXqzBe8lX'), tipo: 'video' },
      { texto: 'Clase 4, aula 10', url: archivo('13357BoQ4jDa2R7IiDtLeM0AZo7qTJFR9'), tipo: 'video' },
      { texto: 'Video resumen: modelos funcionales', url: archivo('12Icbjuypou6LMpIJseHBF6YAW1TvyGHz'), tipo: 'video' },
      { texto: 'Video resumen: ecuaciones', url: archivo('170ezRBVDOtaZDqYMYfy861KgvXa6OImc'), tipo: 'video' },
      { texto: 'Presentación de Apoyo en Matemática y Herramientas del Entorno Virtual', url: 'https://www.youtube.com/live/w4O641xrjY4', tipo: 'video', nota: 'En YouTube.' },
      { texto: 'Testimonio de alguien que hizo el ingreso', url: archivo('1tUaKPTCkbEhXmOrvh7Lt1O5eLpP4G4wi'), tipo: 'video' },
    ] },
    { grupo: '¿Qué es la ciencia de datos? Charlas', fuente: 'estudiantes', items: [
      { texto: 'Carpeta "¿Qué es la Ciencia de Datos?" (7 partes)', url: carpeta('1FsxSuJdRxECRovieHj84qo7ANwets0H_'), tipo: 'carpeta' },
      { texto: 'Carpeta "Ciencia de Datos" (3 partes)', url: carpeta('1sI2Nl0z8YKAkxo8ZOalNSusckrC5cE-X'), tipo: 'carpeta' },
      { texto: 'Curso de ciencia de datos para principiantes', url: 'https://www.youtube.com/watch?v=UWKQca26LLo', tipo: 'video', nota: 'En YouTube, no es de la UNSL.' },
      { texto: 'Centro de Informática Educativa de la UNSL', url: 'https://youtu.be/irdkvs9J1JQ', tipo: 'video', nota: 'En YouTube.' },
    ] },
    { grupo: 'Plan de estudios y programas de las materias', fuente: 'estudiantes', items: [
      { texto: 'Plan de estudios con correlativas', url: archivo('1cECuXC-txVjKj7iX39xUo3VFbkRG6p5Q'), tipo: 'pdf', nota: 'Qué materia necesitás para cursar o rendir otra.' },
      { texto: '1.er año · Ciencia, Tecnología y Sociedad', url: archivo('1cBZn9llKerNY7Q9AaiXxBgRE1BThxb5Y'), tipo: 'pdf' },
      { texto: '1.er año · Introducción al Álgebra', url: archivo('1NnuBjk943ZmX_7TFT4zcUjhw9wvv3dlH'), tipo: 'pdf' },
      { texto: '1.er año · Cálculo I', url: archivo('1w2N6dFXUDZnELTl8w-_WID61qKpKB_Qi'), tipo: 'pdf' },
      { texto: '1.er año · Álgebra Matricial', url: archivo('1LiZsUlF_WIENchXrZJ5xVPtGDPcKagNQ'), tipo: 'pdf' },
      { texto: '1.er año · Elementos de Programación', url: archivo('15f6qAGRXG4QsZDf3r0r5cIEfiUmUCa7l'), tipo: 'pdf' },
      { texto: '1.er año · Introducción al Análisis y Gestión de Datos', url: archivo('1JB44VuYU21kYHg7J03emAMkCDAOiM0_2'), tipo: 'pdf' },
      { texto: '2.º año · Laboratorio de Datos (SQL)', url: archivo('1Fv61hJUJlqtercLbRQHmCQEEIkZZI5Cn'), tipo: 'pdf' },
      { texto: '2.º año · Probabilidad Aplicada', url: archivo('1qVUvneiuHDEnC4eSYWNerZRLiZe1v7id'), tipo: 'pdf' },
      { texto: '2.º año · Modelos Paramétricos', url: archivo('1iZpTfGYKAjL8ia0LcSSJ8wvjmaLJXm8S'), tipo: 'pdf' },
      { texto: '2.º año · Inglés', url: archivo('1caYa36ATD50eXR4GCxs6fOCPIjszU71y'), tipo: 'pdf' },
      { texto: '2.º año · Técnicas de Muestreo', url: archivo('1UWA4a4YUqx2DxanTaqeYzAsF-INZyW4z'), tipo: 'pdf' },
      { texto: '2.º año · Modelos no Paramétricos', url: archivo('1tNku-yEKkLboDDsF83AAMoQ_69IlJRMk'), tipo: 'pdf' },
      { texto: '2.º año · Cálculo II', url: archivo('1GivwS5AtfyFWnfb_wCAMpbMkWN5p9CGb'), tipo: 'pdf' },
      { texto: '2.º año · Taller Integrador I', url: archivo('1yY-fxG8Ne_2ItI_7l5c_PMX0iqYouqsB'), tipo: 'pdf' },
      { texto: '3.er año · Análisis de Datos I', url: archivo('1JyjIHiMKQW_-1HgWKAGoH69WiqwV_oQM'), tipo: 'pdf' },
      { texto: '3.er año · Estimación Bayesiana', url: archivo('1DFQmiO8OFwRwcqPrx1mNxlUdeGXij6pj'), tipo: 'pdf' },
      { texto: '3.er año · Datos Categóricos', url: archivo('1PtGc-mYNVNoo7X3AkOSfx0u6CoJl9-8m'), tipo: 'pdf' },
      { texto: '3.er año · Análisis de Datos II', url: archivo('1YaEWVlEe6dXzXTh4WZMkAXmHfno0Ksb7'), tipo: 'pdf' },
      { texto: '3.er año · Modelos y Simulación', url: archivo('1syDDVpg_EAPUFfMRHgpJg-NoZgEFZgbd'), tipo: 'pdf' },
      { texto: '3.er año · Taller Integrador II', url: archivo('1TITegzQASgPO-asSyRyCh7Kv9nTtYgaY'), tipo: 'pdf' },
    ] },
    { grupo: '1.er año 2026 · Introducción al Álgebra', fuente: 'estudiantes', items: [
      { texto: 'Página de la materia', url: sitio('introduccion-al-algebra-2026'), tipo: 'pagina' },
      { texto: 'Unidad 1: Lógica y razonamiento deductivo (teoría)', url: archivo('1JXuXvYoFpgkmEwe01oTBTPflXfU7SvgU'), tipo: 'pdf', nota: 'Es lo que estudiás en la semana 1 de tu plan.' },
      { texto: 'Unidad 1: guía de actividades prácticas', url: archivo('1C_jOGOjxOjoCzif13WBwNznarhNHr0gU'), tipo: 'pdf' },
      { texto: 'Unidad 2: Relaciones y combinatoria (teoría)', url: archivo('1ODXx_uV9owER4popXUYMXpdLhcXW9_V7'), tipo: 'pdf' },
      { texto: 'Unidad 2: guía de actividades prácticas', url: archivo('1pROUpuEgSNOl67iKHIS6sIQEQF4uCjX3'), tipo: 'pdf' },
      { texto: 'Unidad 3: Vectores, rectas y planos (teoría, 1.ª parte)', url: archivo('13-m4a7XKLWZHXUVQcapbr_BSpTnpiGKW'), tipo: 'pdf' },
      { texto: 'Unidad 3: guía de actividades prácticas, 1.ª parte', url: archivo('163avWim_oh6V0ECCRB9xIgZ5uj_eFe8h'), tipo: 'pdf' },
      { texto: 'Unidad 3: Vectores, rectas y planos (teoría, 2.ª parte)', url: archivo('18p3bgj92xzFv-eQlJh1WozN1c-CEyQ0A'), tipo: 'pdf' },
      { texto: 'Unidad 3: guía de actividades prácticas, 2.ª parte', url: archivo('1nhplyipPe3ebZlQSapdekp9h3tN2t58f'), tipo: 'pdf' },
      { texto: 'Unidad 4: Sistemas de ecuaciones lineales (teoría)', url: archivo('1NBQiaHXk4mnae9kfuiogCvjUgTF5jMYl'), tipo: 'pdf' },
      { texto: 'Unidad 4: guía de actividades prácticas', url: archivo('1gi65SUUQ4X02gHj3NjphBuMyrT-fIT70'), tipo: 'pdf' },
    ] },
    { grupo: '1.er año 2026 · Cálculo I', fuente: 'estudiantes', items: [
      { texto: 'Página de la materia', url: sitio('calculo--1'), tipo: 'pagina' },
      { texto: 'Unidad 1: Funciones logísticas', url: archivo('1TW_Zx7n-lp1pbvLIICROj9mfoCR3kYu3'), tipo: 'pdf' },
      { texto: 'Unidad 1: problemas', url: archivo('1oewsmQ7RdgWq6h6vva8rExCWEvPiIboL'), tipo: 'pdf' },
      { texto: 'Unidad 2: Límite y continuidad', url: archivo('1w-0oNl60y2jOa9c20ver9oU04ILuRt3m'), tipo: 'pdf' },
      { texto: 'Unidad 2: práctico resuelto', url: archivo('1f8cl3qguM0a8F1DiApiekhB8O95ecYHG'), tipo: 'pdf' },
      { texto: 'Unidad 3: Derivada, definición y reglas', url: archivo('1RcZ7484TYYZQvbj6yigDN1adz6UAVEn2'), tipo: 'pdf' },
      { texto: 'Unidad 3: Derivada y sus aplicaciones', url: archivo('1ZDHtrIWdKL5aLQcdj9dUKsnQBkZEYO3n'), tipo: 'pdf' },
      { texto: 'Unidad 4: Integrales', url: archivo('1sWDA2uHyJv-tgnGhyxOm1xhvU159qvQU'), tipo: 'pdf' },
      { texto: 'Unidad 4: práctico resuelto', url: archivo('13JS6N7zTAz-qbXQxq-dkoyl3qEKWBpoT'), tipo: 'pdf' },
      { texto: 'Video: Cálculo para analistas de datos', url: archivo('1aV_SoV2ojsMJFgLT1VWLdjWFPXmhDIo2'), tipo: 'video' },
      { texto: 'Video: Cálculo, el lenguaje del cambio', url: archivo('1WdwTJFl2ei3vsRlov4bnzZSdOBG1SHjG'), tipo: 'video' },
      { texto: 'Clase grabada del 21/4', url: archivo('1nnXU3BuSlpbVaQA7BM3CmWMjqYtmSf0u'), tipo: 'video' },
      { texto: 'Clase grabada del 28/4', url: archivo('1KxZ-FLQQXyVUzLWqRZ0XZ6IKwh8YXN3r'), tipo: 'video' },
      { texto: 'Clase grabada del 5/5', url: archivo('1y_sfJh_8lPSELokbq7dNVWEFu7d-47EE'), tipo: 'video' },
    ] },
    { grupo: '1.er año 2026 · Ciencia, Tecnología y Sociedad', fuente: 'estudiantes', items: [
      { texto: 'Página de la materia', url: sitio('ciencia-tec-y-sociedad-2026'), tipo: 'pagina' },
      { texto: 'Presentación y Unidad 1, parte 1', url: archivo('18XsRZwzP7PjFzP0DEdDOmqvmc7dMy6gF'), tipo: 'video' },
      { texto: 'Unidad 2: Paradigmas en la investigación científica', url: archivo('1kl4HB1SE93sqHq0s2w-1GedUWdkJNFze'), tipo: 'pdf' },
      { texto: 'Unidad 2: síntesis', url: archivo('1gjP6fqARQBOFybg9O3VvRUjzuDj4mTNc'), tipo: 'pdf' },
      { texto: 'Unidad 3: La revolución tecnocientífica', url: archivo('1bRtGFCJ2Y9dkUEwI3anO8we5pTgKDnMA'), tipo: 'pdf' },
      { texto: 'Unidad 3: síntesis, 1.ª parte', url: 'https://docs.google.com/presentation/d/1aVThHTzkzSUg8HzOui-RAmQ5AUOIqIYQ/edit', tipo: 'presentacion' },
    ] },
    { grupo: 'Años anteriores (2024 y 2025): carpetas por materia', fuente: 'estudiantes', nota: 'Material de cursadas anteriores, ordenado por unidad y con exámenes. Las carpetas "Bibliografía" tienen libros: buscalos en la biblioteca de la UNSL.', items: [
      { texto: 'Carpeta general de años anteriores', url: carpeta('1A2lxG9l1GE5TnwEjfrSciKPpNtAU7y_S'), tipo: 'carpeta' },
      { texto: '1.er año · Introducción al Álgebra', url: carpeta('1jTjXeUZnrPP4OxhXiM1_6zXzb18ppDpB'), tipo: 'carpeta' },
      { texto: '1.er año · Cálculo I', url: carpeta('1NzNQQReapRUJE09kIIxH_Xil_StCAhLp'), tipo: 'carpeta' },
      { texto: '1.er año · Ciencia, Tecnología y Sociedad', url: carpeta('1alZJcdw4ZuK7Om5r9OqS41Gox6OKkPbJ'), tipo: 'carpeta' },
      { texto: '1.er año · Álgebra Matricial', url: carpeta('1nZR9M5urAE91XNWgS5ZlTmgELIRADqSx'), tipo: 'carpeta' },
      { texto: '1.er año · Elementos de Programación', url: carpeta('15-PYh-8x6fgxjZGshrgzoRFFC0HE8LSj'), tipo: 'carpeta' },
      { texto: '1.er año · Introducción al Análisis y Gestión de Datos', url: carpeta('1FKx6xga9onxxv1E7jkH7c1zOQxDtGjPz'), tipo: 'carpeta' },
      { texto: '2.º año · Laboratorio de Datos', url: carpeta('1JVB7St0XIOhdrFTP2cVNho6R9TItVsfe'), tipo: 'carpeta' },
      { texto: '2.º año · Probabilidad Aplicada', url: carpeta('1BG5X7S_9cfsF7TsvbeS-kt5kzKKub8wU'), tipo: 'carpeta' },
      { texto: '2.º año · Examen final de Probabilidad Aplicada (agosto 2025)', url: archivo('16vyX057eC4Fj5tLtiI8137ukfDPxUaCx'), tipo: 'pdf' },
      { texto: '2.º año · Modelos Paramétricos', url: carpeta('18Ng9EGMG4UffhC7O1mpn40w_CPEbErRf'), tipo: 'carpeta' },
      { texto: '2.º año · Inglés', url: carpeta('1ZDpopQ19fvmKau-6fqDV69E7EjWCSdp3'), tipo: 'carpeta' },
      { texto: '2.º año · Técnicas de Muestreo', url: carpeta('1VLe6ZFMy4Gn5VBHsH4pCCCAdwEa7ZHmg'), tipo: 'carpeta' },
      { texto: '2.º año · Modelos no Paramétricos', url: carpeta('16EAMCJVIhC3oVw7APo7tetgK9815fcLV'), tipo: 'carpeta' },
      { texto: '2.º año · Cálculo II', url: carpeta('13EKvJmeNnev4plIp4uKnWtFkkU_f63Vq'), tipo: 'carpeta' },
      { texto: '2.º año · Taller Integrador I', url: carpeta('1kH7oU_VDokRj1P90a33fsir-tqTySnDD'), tipo: 'carpeta' },
      { texto: '3.er año · Clase de Análisis de Datos II y Taller Integrador II', url: 'https://www.youtube.com/live/ECwN9_HmIF0', tipo: 'video', nota: 'En YouTube.' },
    ] },
    { grupo: 'Sitio oficial de la carrera: cada sección', fuente: 'oficial', items: [
      { texto: 'Inicio', url: OFICIAL_LAYGD + 'inicio', tipo: 'pagina' },
      { texto: 'La carrera', url: OFICIAL_LAYGD + 'carrera', tipo: 'pagina' },
      { texto: 'Inscripciones', url: OFICIAL_LAYGD + 'inscripciones', tipo: 'pagina' },
      { texto: 'Curso de ingreso', url: OFICIAL_LAYGD + 'curso-de-ingreso', tipo: 'pagina' },
      { texto: 'Documentación de ingreso', url: OFICIAL_LAYGD + 'documentaci%C3%B3n-de-ingreso', tipo: 'pagina', nota: 'Qué papeles hay que presentar en abril.' },
      { texto: 'Campus virtual', url: OFICIAL_LAYGD + 'campus-virtual', tipo: 'pagina' },
      { texto: 'Primer año (ingresantes)', url: OFICIAL_LAYGD + 'primer-a%C3%B1o-ingresantes', tipo: 'pagina' },
      { texto: '1.er cuatrimestre: grilla de materias y correlatividades', url: OFICIAL_LAYGD + '1-cuatrimestre', tipo: 'pagina' },
      { texto: '2.º cuatrimestre', url: OFICIAL_LAYGD + '2-cuatrimestre', tipo: 'pagina' },
      { texto: 'Exámenes finales', url: OFICIAL_LAYGD + 'ex%C3%A1menes-finales', tipo: 'pagina' },
      { texto: 'Equivalencias', url: OFICIAL_LAYGD + 'equivalencias', tipo: 'pagina' },
      { texto: 'Formulario de equivalencias (2025)', url: archivo('1nPD_v9iqeRUvp_-T6s2wQ8eM101xguWg'), tipo: 'doc', nota: 'Solo si aprobaste materias en otra carrera.' },
      { texto: 'Certificados', url: OFICIAL_LAYGD + 'certificados', tipo: 'pagina' },
      { texto: 'Contacto', url: OFICIAL_LAYGD + 'contacto', tipo: 'pagina' },
    ] },
    { grupo: 'Sitio de estudiantes: cada sección', fuente: 'estudiantes', nota: 'Parte del texto de este sitio está hecho con IA: tomalo como opinión, no como dato oficial.', items: [
      { texto: 'Inicio', url: ESTUDIANTES + 'inicio', tipo: 'pagina' },
      { texto: 'Asuntos académicos', url: ESTUDIANTES + 'asuntos-acad%C3%A9micos', tipo: 'pagina' },
      { texto: 'Crédito horario', url: ESTUDIANTES + 'asuntos-acad%C3%A9micos/cr%C3%A9dito-horario', tipo: 'pagina' },
      { texto: 'Cuántas horas de estudio lleva', url: ESTUDIANTES + 'asuntos-acad%C3%A9micos/estimaci%C3%B3n-de-hsestudio', tipo: 'pagina' },
      { texto: 'La carrera frente a la inteligencia artificial', url: ESTUDIANTES + 'asuntos-acad%C3%A9micos/laygd-vs-ia', tipo: 'pagina' },
      { texto: 'Lenguajes de programación', url: ESTUDIANTES + 'asuntos-acad%C3%A9micos/lenguajes', tipo: 'pagina' },
      { texto: 'Consejos de estudio, audios y videos', url: ESTUDIANTES + 'grupo-de-w', tipo: 'pagina' },
      { texto: 'Primer año', url: sitio('primer-anio-laygd'), tipo: 'pagina' },
      { texto: 'Segundo año', url: sitio('segundo-anio-laygd'), tipo: 'pagina' },
      { texto: 'Tercer año', url: sitio('tercer-anio-laygd'), tipo: 'pagina' },
    ] },
    { grupo: 'Tus apuntes y prácticas', fuente: 'tuyo', items: [
      { texto: 'Práctica con el estilo del ingreso (13 preguntas)', url: REPO + 'estudios/LAyGD/ingreso/practica/2026-12-11_preguntas-estilo-ingreso.md', tipo: 'doc' },
      { texto: 'Qué trae el libro de Matemática 2027', url: REPO + 'estudios/LAyGD/ingreso/material/2026-12-11_cuadernillo-ingreso-2027.md', tipo: 'doc' },
      { texto: 'Resumen del sitio de estudiantes', url: REPO + 'estudios/LAyGD/ingreso/material/2026-12-11_sitio-estudiantes-laygd-2026.md', tipo: 'doc' },
      { texto: 'El plan de estudios, materia por materia', url: REPO + 'estudios/LAyGD/carrera/plan-de-estudios.md', tipo: 'doc' },
      { texto: 'Comparación de tus tres carreras', url: REPO + 'estudios/comun/mapa-de-materias.md', tipo: 'doc' },
    ] },
  ],
  undec: [
    { grupo: 'Cuadernillos del curso de ingreso 2027', fuente: 'oficial', items: [
      { texto: 'Cuadernillo de Matemática', url: archivo('1o7X_kMkdw4lMEDInC9K7J3uf5fWhsVik'), tipo: 'pdf' },
      { texto: 'Cuadernillo de Lógica', url: archivo('167SxUCRNyFJwFHTAEHCaSY_5nGGnBUKq'), tipo: 'pdf', nota: 'Es resolución de problemas, no lógica proposicional.' },
      { texto: 'Cuadernillo de Introducción a la Vida Universitaria', url: archivo('1s01hn_huJtbp9SFoTAsQGA0-ZAVtSqdb'), tipo: 'pdf' },
      { texto: 'Carpeta con los tres cuadernillos', url: carpeta('1DeSAHFztEsDa1X71yIunGYm3patA5pIH'), tipo: 'carpeta' },
    ] },
    { grupo: 'Planes de estudio', fuente: 'oficial', items: [
      { texto: 'Plan de Ciencia de Datos', url: 'https://www.undec.edu.ar/wp-content/uploads/2026/09/PLAN_CS_DATOS.pdf', tipo: 'pdf' },
      { texto: 'Plan de Desarrollo Web', url: 'https://www.undec.edu.ar/wp-content/uploads/2026/11/PLAN_DESARROLLO-WEB.pdf', tipo: 'pdf' },
      { texto: 'Ordenanza 014/24: crea Ciencia de Datos', url: 'https://www.undec.edu.ar/wp-content/uploads/2025/06/Ord.-N%C2%B0-014-24-Tec.-en-Ciencia-de-Datos-Nueva-Carrera-2.pdf', tipo: 'pdf' },
      { texto: 'Ordenanza 013/24: crea Desarrollo Web', url: 'https://www.undec.edu.ar/wp-content/uploads/2025/06/Ord.-N%C2%B0-013-24-Tec.-Univ.-en-Desarrollo-Web-Nueva-Carrera-7.pdf', tipo: 'pdf' },
    ] },
    { grupo: 'Páginas de la universidad', fuente: 'oficial', items: [
      { texto: 'Curso de ingreso', url: 'https://www.undec.edu.ar/curso-de-ingreso/', tipo: 'pagina' },
      { texto: 'Preinscripciones 2027 (los pasos y la documentación)', url: 'https://www.undec.edu.ar/apertura-del-periodo-de-preinscripciones-para-el-ciclo-lectivo-2027/', tipo: 'pagina' },
      { texto: 'Tecnicatura en Ciencia de Datos', url: 'https://www.undec.edu.ar/tecnicatura-universitaria-en-ciencia-de-datos/', tipo: 'pagina' },
      { texto: 'Tecnicatura en Desarrollo Web', url: 'https://www.undec.edu.ar/tecnicatura-universitaria-en-desarrollo-web/', tipo: 'pagina' },
      { texto: 'Todas las carreras', url: 'https://www.undec.edu.ar/oferta-academica/', tipo: 'pagina' },
    ] },
    { grupo: 'Tus apuntes', fuente: 'tuyo', items: [
      { texto: 'El curso de ingreso, explicado', url: REPO + 'estudios/UNdeC/ingreso/guia-del-ingreso.md', tipo: 'doc' },
      { texto: 'Temario de los cuadernillos', url: REPO + 'estudios/UNdeC/ingreso/material/2026-12-11_cuadernillos-escuela-ingenieria.md', tipo: 'doc' },
      { texto: 'Ciencia de Datos, materia por materia', url: REPO + 'estudios/UNdeC/tec-ciencia-de-datos/README.md', tipo: 'doc' },
      { texto: 'Desarrollo Web, materia por materia', url: REPO + 'estudios/UNdeC/tec-desarrollo-web/README.md', tipo: 'doc' },
      { texto: 'Comparación de tus tres carreras', url: REPO + 'estudios/comun/mapa-de-materias.md', tipo: 'doc' },
    ] },
  ],
};
