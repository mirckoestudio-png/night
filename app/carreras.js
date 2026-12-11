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
