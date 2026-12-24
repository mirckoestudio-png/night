// ============================================================
// simulacros.js — los exámenes de práctica del ingreso de la LAyGD
// ------------------------------------------------------------
// Las preguntas son INVENTADAS para Night, con el estilo de las
// autoevaluaciones 2026 del curso. No son preguntas reales.
// Por confirmar: cuántas preguntas trae el examen real, cuánto dura
// y con qué puntaje se aprueba.
//
// Cada pregunta lleva: tema (una clave de SIM_TEMAS), p (el enunciado),
// por (la explicación) y UNA de estas formas de contestar:
//   op + ok       opción múltiple (ok = la posición correcta, desde 0)
//   vf            verdadero o falso (vf = la respuesta)
//   num           un número
//   huecos        varios menús: [{ antes, op, ok }]
// Puede llevar además tabla ([encabezados, ...filas]) o grafico (una función).
// Las cuentas se revisan con: node .claude/hooks/probar-simulacros.js
// ============================================================

const SIM_TEMAS = {
  funciones: ['Funciones', APUNTES.funciones],
  lineales: ['Modelos lineales', APUNTES.lineales],
  exponenciales: ['Modelos exponenciales', APUNTES.exponenciales],
  cuadraticos: ['Modelos cuadráticos', APUNTES.cuadraticos],
  oferta: ['Oferta, demanda y utilidad', APUNTES.oferta],
  enunciado: ['Del enunciado a la ecuación', APUNTES.enunciado],
  ecuaciones: ['Ecuaciones', APUNTES.ecuaciones],
  proporcionalidad: ['Proporcionalidad y porcentajes', APUNTES.proporcionalidad],
  inecuaciones: ['Inecuaciones', APUNTES.inecuaciones],
  sistemas: ['Sistemas de ecuaciones', APUNTES.sistemas],
};

const RECTAS = ['Creciente, con ordenada al origen positiva', 'Creciente, con ordenada al origen negativa', 'Decreciente, con ordenada al origen positiva', 'Decreciente, con ordenada al origen negativa', 'Constante, con ordenada al origen negativa'];

// Con qué se corrige el problema a desarrollar: de 0 a 2 puntos cada uno.
const SIM_CRITERIOS = [
  'Lee bien los datos',
  'Describe el cambio con números (diferencias, porcentajes o tasa)',
  'El pronóstico es razonable y explica cómo lo calculó',
  'Lo justifica con matemática (un modelo o una fórmula)',
  'Nombra limitaciones',
  'Escribe claro y ordenado',
];

const SIMULACROS = [
  {
    id: 'sim-1', plan: 'simulacro-1', nombre: 'Simulacro 1', minutos: 90,
    preguntas: [
      { tema: 'funciones', p: 'Esta tabla, ¿representa a y como función de x?', tabla: [['x', 'y'], ['1', '4'], ['2', '5'], ['3', '6'], ['2', '7']], vf: false,
        por: 'El 2 aparece con dos valores distintos de y (5 y 7). En una función, a cada x le corresponde un solo y.' },
      { tema: 'lineales', p: '¿Cómo es esta recta?', grafico: x => -x + 2, op: RECTAS, ok: 2,
        por: 'De izquierda a derecha baja, así que es decreciente. Corta el eje y en 2, que es positivo.' },
      { tema: 'lineales', p: 'Completá sobre la función y = 3x − 5.', huecos: [
        { antes: 'La pendiente es', op: ['−5', '3', 'x'], ok: 1 }, { antes: 'La ordenada al origen es', op: ['3', '5', '−5'], ok: 2 }, { antes: 'La recta es', op: ['creciente', 'decreciente', 'constante'], ok: 0 }],
        por: 'En y = ax + b, a es la pendiente (3) y b es la ordenada al origen (−5, con su signo). Como la pendiente es positiva, la recta sube.' },
      { tema: 'lineales', p: 'Un remís cobra $1.500 de bajada de bandera y $800 por kilómetro. ¿Cuántos pesos cuesta un viaje de 12 km?', num: 11100,
        por: 'El modelo es C(x) = 800x + 1.500. Con x = 12: 9.600 + 1.500 = 11.100.' },
      { tema: 'exponenciales', p: 'Una colonia empieza con 50 bacterias y se duplica todos los días. ¿Qué fórmula da la cantidad después de t días?', op: ['N(t) = 50 + 2t', 'N(t) = 2 · 50ᵗ', 'N(t) = 50 · t²', 'N(t) = 50 · 2ᵗ'], ok: 3,
        por: 'Se multiplica por 2 cada día: el valor inicial (50) por el factor (2) elevado a los días. Probá con t = 1: tiene que dar 100.' },
      { tema: 'exponenciales', p: 'Una máquina pierde cada año el 10 % del valor que tenía el año anterior. ¿Por qué número se multiplica su valor cada año?', op: ['0,1', '0,9', '1,1', '−10'], ok: 1,
        por: 'Si pierde el 10 %, le queda el 90 %: se multiplica por 1 − 0,10 = 0,9.' },
      { tema: 'cuadraticos', p: '¿Qué tiene la parábola y = −x² + 6x − 5?', op: ['Un mínimo en (3; 4)', 'Un máximo en (−3; −32)', 'Un máximo en (3; 4)', 'Un máximo en (6; −5)'], ok: 2,
        por: 'El vértice está en x = −b/(2a) = −6/(−2) = 3, y ahí y = −9 + 18 − 5 = 4. Como a es negativo, la parábola abre hacia abajo y el vértice es un máximo.' },
      { tema: 'oferta', p: 'La demanda de un producto es q = 100 − 2p y la oferta es q = 3p. ¿Cuál es el precio de equilibrio?', num: 20,
        por: 'En el equilibrio, demanda y oferta son iguales: 100 − 2p = 3p, entonces 100 = 5p y p = 20.' },
      { tema: 'enunciado', p: '"El triple de la diferencia entre un número y 4 es 15." Si x es el número, ¿qué ecuación lo dice?', op: ['3(x − 4) = 15', '3x − 4 = 15', 'x − 4 · 3 = 15', '3(4 − x) = 15'], ok: 0,
        por: 'Primero está la diferencia entre el número y 4, que es x − 4, y después su triple. El paréntesis hace falta: 3x − 4 es "el triple de un número, menos 4".' },
      { tema: 'ecuaciones', p: '¿Son equivalentes (x − 2)² = 25 y x − 2 = 5?', op: ['Sí, tienen las mismas soluciones', 'No: en la segunda se gana una solución', 'No: en la segunda se pierde una solución'], ok: 2,
        por: 'En la primera, x − 2 puede ser 5 o −5: las soluciones son 7 y −3. La segunda solo tiene el 7, así que se perdió el −3.' },
      { tema: 'ecuaciones', p: 'Si sumás 7 a los dos lados de una ecuación, queda una ecuación equivalente.', vf: true,
        por: 'Sumar o restar lo mismo de los dos lados no cambia las soluciones.' },
      { tema: 'ecuaciones', p: 'Resolvé 5x − 3 = 2x + 12. ¿Cuánto vale x?', num: 5,
        por: 'Se resta 2x: 3x − 3 = 12. Se suma 3: 3x = 15. Entonces x = 5. Control: 25 − 3 = 22 y 10 + 12 = 22.' },
      { tema: 'proporcionalidad', p: '6 máquinas iguales hacen un trabajo en 8 horas. ¿Cuántas horas tardan 4 de esas máquinas?', num: 12,
        por: 'Con menos máquinas se tarda más: es inversa. El producto no cambia: 6 · 8 = 48, y 48 ÷ 4 = 12.' },
      { tema: 'inecuaciones', p: '¿Cuál es la solución de −2x + 1 > 7?', op: ['x > −3', 'x < −3', 'x < 3', 'x > 3'], ok: 1,
        por: 'Se resta 1: −2x > 6. Al dividir por −2, que es negativo, el signo se da vuelta: x < −3. Probá con x = −4: 8 + 1 = 9, que es mayor que 7.' },
      { tema: 'sistemas', p: 'La suma de dos números es 10 y la diferencia entre el mayor y el menor es 4. ¿Cuál es el mayor?', num: 7,
        por: 'x + y = 10 y x − y = 4. Si las sumás, 2x = 14 y x = 7. El otro es 3.' },
    ],
    desarrollo: {
      texto: 'La tabla muestra cuántas personas se anotaron cada año en los cursos de un centro cultural (datos inventados).',
      tabla: [['Año', 'Personas'], ['2018', '200'], ['2019', '226'], ['2020', '249'], ['2021', '276'], ['2022', '300'], ['2023', '324']],
      pedidos: ['Describí con números cómo cambia la cantidad de personas año a año.', 'Hacé un pronóstico para 2026.', 'Justificalo con un modelo matemático y nombrá al menos dos limitaciones.'],
      modelo: 'Los aumentos son 26, 23, 27, 24 y 24 personas: parecidos entre sí, así que conviene un modelo **lineal**. En 5 años se pasó de 200 a 324: 124 personas más, un promedio de 24,8 por año. Si t son los años desde 2018, el modelo es P(t) = 24,8 · t + 200. En 2026, t = 8 y P(8) = 398,4: unas **398 personas**.\n\n**Limitaciones:** supone que el ritmo sigue igual tres años más; el centro puede llegar a su cupo máximo; un cambio de precio, de cursos o un hecho raro cortaría la tendencia; y son solo 6 datos.\n\nTambién vale trazar la recta de tendencia en Excel o GeoGebra: da casi lo mismo.',
    },
  },
  {
    id: 'sim-2', plan: 'simulacro-2', nombre: 'Simulacro 2', minutos: 90,
    preguntas: [
      { tema: 'funciones', p: 'Una función está formada por los pares (1; 3), (2; 3) y (4; 5). ¿Cuál es su rango (o imagen)?', op: ['{1, 2, 4}', '{1, 2, 3, 4, 5}', '{3, 5}', '{5}'], ok: 2,
        por: 'El rango son los valores de llegada, los y: 3 y 5. El 3 se escribe una sola vez. {1, 2, 4} es el dominio.' },
      { tema: 'funciones', p: 'La recta vertical x = 3 es el gráfico de una función que a cada x le asigna un y.', vf: false,
        por: 'A x = 3 le corresponderían infinitos valores de y. Si una recta vertical toca un gráfico en más de un punto, no es una función.' },
      { tema: 'lineales', p: '¿Cómo es esta recta?', grafico: x => 2 * x - 3, op: RECTAS, ok: 1,
        por: 'Sube de izquierda a derecha y corta el eje y en −3.' },
      { tema: 'lineales', p: 'Una recta pasa por (0; 4) y (2; 0). ¿Cuál es su ecuación?', op: ['y = −2x + 4', 'y = 2x + 4', 'y = 4x − 2', 'y = −½x + 4'], ok: 0,
        por: 'La pendiente es (0 − 4)/(2 − 0) = −2, y la ordenada al origen es 4, porque pasa por (0; 4).' },
      { tema: 'lineales', p: 'Un tanque tiene 600 litros y pierde 25 litros por hora. ¿En cuántas horas se vacía?', num: 24,
        por: 'El modelo es V(t) = 600 − 25t. Se vacía cuando V = 0: 25t = 600 y t = 24.' },
      { tema: 'exponenciales', p: '¿Qué modelo sigue esta tabla?', tabla: [['x', 'y'], ['0', '5'], ['1', '15'], ['2', '45'], ['3', '135']], op: ['Lineal: suma 10 cada vez', 'Exponencial: se multiplica por 3 cada vez', 'Cuadrático', 'Lineal: suma 30 cada vez'], ok: 1,
        por: 'Las diferencias (10, 30 y 90) no son iguales, pero los cocientes sí: 15/5 = 45/15 = 135/45 = 3. Es y = 5 · 3ˣ.' },
      { tema: 'exponenciales', p: 'Un pueblo tiene 10.000 habitantes y crece un 20 % por año. ¿Cuántos va a tener en 2 años?', num: 14400,
        por: '10.000 · 1,2² = 10.000 · 1,44 = 14.400. No es 14.000: el segundo año, el 20 % se calcula sobre 12.000.' },
      { tema: 'cuadraticos', p: 'Completá sobre la parábola y = 2x² − 8x + 3.', huecos: [
        { antes: 'Abre hacia', op: ['abajo', 'arriba'], ok: 1 }, { antes: 'Su vértice es un', op: ['mínimo', 'máximo'], ok: 0 }, { antes: 'El vértice está en x =', op: ['4', '−2', '2'], ok: 2 }],
        por: 'Como a = 2 es positivo, abre hacia arriba y el vértice es un mínimo. Está en x = −b/(2a) = 8/4 = 2.' },
      { tema: 'cuadraticos', p: 'La altura de una pelota, en metros, es h(t) = −5t² + 20t, con t en segundos. ¿Cuál es la altura máxima?', num: 20,
        por: 'El vértice está en t = −20/(−10) = 2 segundos. Ahí h(2) = −20 + 40 = 20 metros. Ojo: 2 es el momento y 20 es la altura.' },
      { tema: 'oferta', p: 'Un taller tiene $2.000 de costo fijo. Hacer cada unidad cuesta $30 y se vende a $50. ¿Cuál es la utilidad por vender q unidades?', op: ['U(q) = 50q − 2.000', 'U(q) = 80q − 2.000', 'U(q) = 20q + 2.000', 'U(q) = 20q − 2.000'], ok: 3,
        por: 'Utilidad = ingreso − costo = 50q − (30q + 2.000) = 20q − 2.000. El costo entero va restando.' },
      { tema: 'enunciado', p: '"La suma de un número entero y el que le sigue es 47." ¿Qué ecuación lo dice?', op: ['x + 1 = 47', 'x + (x + 1) = 47', 'x · (x + 1) = 47', 'x + y + 1 = 47'], ok: 1,
        por: 'El que le sigue a x es x + 1. Sumados: x + (x + 1) = 47, que da x = 23. Son 23 y 24.' },
      { tema: 'ecuaciones', p: 'Alguien pasa de x² = 4x a x = 4, dividiendo los dos lados por x. ¿Está bien?', op: ['Sí, son equivalentes', 'No: se pierde la solución x = 0', 'No: se gana la solución x = 0', 'No: se pierde la solución x = −4'], ok: 1,
        por: 'x = 0 también cumple x² = 4x (0 = 0). Al dividir por x se supuso que x no era 0, y esa solución se perdió.' },
      { tema: 'proporcionalidad', p: 'Un precio sube un 25 % y después baja un 20 %. ¿Cómo queda respecto del original?', op: ['5 % más caro', '5 % más barato', 'Igual', '45 % más caro'], ok: 2,
        por: '1,25 · 0,80 = 1: queda igual. Los porcentajes seguidos se multiplican, no se suman ni se restan.' },
      { tema: 'inecuaciones', p: 'Tenés $5.000. La entrada al parque cuesta $800 y cada juego, $600. ¿A cuántos juegos podés subir como máximo?', num: 7,
        por: '800 + 600j ≤ 5.000, entonces 600j ≤ 4.200 y j ≤ 7.' },
      { tema: 'sistemas', p: '¿Cuántas soluciones tiene el sistema 2x + 4y = 10, x + 2y = 7?', op: ['Ninguna', 'Una sola', 'Dos', 'Infinitas'], ok: 0,
        por: 'Si multiplicás la segunda por 2, queda 2x + 4y = 14. Pero la primera dice que eso mismo vale 10: es imposible. Son dos rectas paralelas.' },
    ],
    desarrollo: {
      texto: 'La tabla muestra los reclamos que recibió por año una empresa de internet (datos inventados).',
      tabla: [['Año', 'Reclamos'], ['2019', '800'], ['2020', '640'], ['2021', '515'], ['2022', '410'], ['2023', '330'], ['2024', '262']],
      pedidos: ['Describí con números cómo cambian los reclamos año a año. ¿Bajan siempre la misma cantidad?', 'Hacé un pronóstico para 2026.', 'Justificalo con un modelo matemático y nombrá al menos dos limitaciones.'],
      modelo: 'Las bajas son 160, 125, 105, 80 y 68: cada vez más chicas, así que **no es lineal**. Los cocientes entre un año y el anterior son 0,80, 0,80, 0,80, 0,80 y 0,79: casi iguales. Cada año queda alrededor del 80 % de los reclamos, es decir, bajan un 20 %. Es un modelo **exponencial decreciente**: R(t) = 800 · 0,8ᵗ, con t en años desde 2019. En 2026, t = 7 y R(7) ≈ 168: unos **168 reclamos**. (Si partís del último dato, 262 · 0,8² ≈ 168: da lo mismo.)\n\n**Limitaciones:** supone que se sigue mejorando al mismo ritmo; el modelo nunca llega a 0, pero en la realidad puede haber un piso de reclamos que no baja más; una falla grande del servicio o más clientes lo cambiarían todo; y son solo 6 datos.\n\nUn modelo lineal acá engaña: con una baja promedio de unos 108 por año, en 2027 daría una cantidad negativa de reclamos.',
    },
  },
  {
    id: 'sim-3', plan: 'simulacro-4', nombre: 'Simulacro final', minutos: 90,
    preguntas: [
      { tema: 'funciones', p: 'Si f(x) = x² − 3x + 2, ¿cuánto vale f(−2)?', num: 12,
        por: '(−2)² − 3 · (−2) + 2 = 4 + 6 + 2 = 12. Los paréntesis cuidan los signos.' },
      { tema: 'funciones', p: 'Esta tabla, ¿representa a y como función de x?', tabla: [['x', 'y'], ['1', '5'], ['2', '5'], ['3', '8']], vf: true,
        por: 'Cada x tiene un solo y. Que dos x lleguen al mismo 5 está permitido.' },
      { tema: 'lineales', p: '¿Cómo es esta recta?', grafico: () => -2, op: RECTAS, ok: 4,
        por: 'Es horizontal: y vale siempre −2. La pendiente es 0 y la ordenada al origen, −2.' },
      { tema: 'lineales', p: 'El plan A cuesta $3.000 fijos más $50 por minuto. El plan B, $1.000 fijos más $90 por minuto. ¿Cuándo conviene el A?', op: ['Siempre', 'Con más de 50 minutos', 'Con menos de 50 minutos', 'Con más de 20 minutos'], ok: 1,
        por: '3.000 + 50m < 1.000 + 90m, entonces 2.000 < 40m y m > 50. A los 50 minutos cuestan lo mismo: $5.500.' },
      { tema: 'lineales', p: 'La tabla es de una función lineal. Completá.', tabla: [['x', 'y'], ['0', '7'], ['2', '13'], ['4', '19']], huecos: [
        { antes: 'La pendiente es', op: ['6', '3', '7'], ok: 1 }, { antes: 'La ordenada al origen es', op: ['7', '0', '3'], ok: 0 }, { antes: 'Cuando x = 10, y vale', op: ['30', '67', '37'], ok: 2 }],
        por: 'Cuando x avanza 2, y sube 6: la pendiente es 6/2 = 3. En x = 0 vale 7. Entonces y = 3x + 7, y con x = 10 da 37.' },
      { tema: 'exponenciales', p: 'Un ahorro sigue la fórmula A(t) = 100.000 · 1,03ᵗ, con t en meses. ¿Qué quiere decir el 1,03?', op: ['Que crece $1,03 por mes', 'Que crece un 103 % por mes', 'Que crece un 3 % por mes', 'Que crece un 0,03 % por mes'], ok: 2,
        por: 'Multiplicar por 1,03 es quedarse con lo que había (1) y sumarle el 3 % (0,03).' },
      { tema: 'exponenciales', p: 'Tomás un remedio con 80 mg de una droga y cada 6 horas queda la mitad. ¿Cuántos mg quedan a las 18 horas?', num: 10,
        por: 'En 18 horas pasan 3 períodos de 6 horas: 80 → 40 → 20 → 10. Es 80 · 0,5³.' },
      { tema: 'cuadraticos', p: '¿Cuáles son las raíces de y = x² − 5x + 6?', op: ['−2 y −3', '1 y 6', '−1 y 6', '2 y 3'], ok: 3,
        por: 'Son los x donde y = 0. Con la fórmula: (5 ± √(25 − 24))/2 = (5 ± 1)/2, que da 3 y 2. Control: 4 − 10 + 6 = 0.' },
      { tema: 'cuadraticos', p: 'La ganancia según el precio p es G(p) = −2p² + 80p − 500. ¿Con qué precio es máxima?', num: 20,
        por: 'El vértice está en p = −80/(−4) = 20. La ganancia ahí es −800 + 1.600 − 500 = 300, pero la pregunta es por el precio.' },
      { tema: 'oferta', p: 'La oferta es q = 2p − 10 y la demanda, q = 50 − p. Completá.', huecos: [
        { antes: 'El precio de equilibrio es', op: ['30', '20', '40'], ok: 1 }, { antes: 'La cantidad de equilibrio es', op: ['30', '20', '50'], ok: 0 }, { antes: 'Si el precio fuera 25, de ese producto', op: ['faltaría', 'sobraría'], ok: 1 }],
        por: '2p − 10 = 50 − p, entonces 3p = 60 y p = 20, con q = 30. A un precio de 25 se ofrecen 40 y se piden 25: sobra.' },
      { tema: 'enunciado', p: '"El promedio entre un número y su triple es 18." ¿Qué ecuación lo dice?', op: ['x + 3x/2 = 18', '(x + 3x)/2 = 18', '(x + 3)/2 = 18', '3x/2 = 18'], ok: 1,
        por: 'El promedio de dos cosas es la suma de las dos dividida por 2, con todo adentro del paréntesis. Da 4x = 36 y x = 9.' },
      { tema: 'ecuaciones', p: 'Si multiplicás los dos lados de una ecuación por x, siempre queda una ecuación equivalente.', vf: false,
        por: 'Se puede ganar la solución x = 0. Por ejemplo, x = 5 pasa a ser x² = 5x, que tiene dos soluciones: 5 y 0.' },
      { tema: 'proporcionalidad', p: '5 personas que trabajan 6 horas por día terminan una obra en 8 días. ¿Cuántos días tardan 4 personas que trabajan 10 horas por día?', num: 6,
        por: 'El trabajo total es 5 · 6 · 8 = 240 horas de persona. Las 4 personas hacen 4 · 10 = 40 por día: 240 ÷ 40 = 6 días.' },
      { tema: 'inecuaciones', p: '¿Cuál es la solución de 3(x − 2) ≤ 5x + 4?', op: ['x ≥ −5', 'x ≤ −5', 'x ≥ −1', 'x ≤ 5'], ok: 0,
        por: '3x − 6 ≤ 5x + 4, entonces −10 ≤ 2x y −5 ≤ x. Es lo mismo que x ≥ −5. Probá con x = 0: −6 ≤ 4, que se cumple.' },
      { tema: 'sistemas', p: '2 cafés y 3 medialunas cuestan $5.400. 1 café y 2 medialunas, $3.000. ¿Cuánto cuesta una medialuna?', num: 600,
        por: '2c + 3m = 5.400 y c + 2m = 3.000. Si duplicás la segunda: 2c + 4m = 6.000. Le restás la primera y queda m = 600. El café cuesta $1.800.' },
    ],
    desarrollo: {
      texto: 'Un teatro probó distintos precios y anotó cuántas entradas vendió por función (datos inventados; los precios están en miles de pesos).',
      tabla: [['Precio', 'Entradas'], ['10', '90'], ['20', '80'], ['30', '70'], ['40', '60']],
      pedidos: ['Describí con números cómo cambian las entradas vendidas cuando sube el precio, y calculá cuánto se recauda con cada uno.', 'Pronosticá cuánto se recaudaría con un precio de 70 y con qué precio se recauda más.', 'Justificalo con un modelo matemático y nombrá al menos dos limitaciones.'],
      modelo: 'Cada vez que el precio sube 10, se venden 10 entradas menos: es un modelo **lineal**, E(p) = 100 − p. La recaudación es precio por entradas: 900, 1.600, 2.100 y 2.400 (en miles de pesos). Sube, pero cada vez menos: 700, 500 y 300. Es un modelo **cuadrático**, R(p) = p · (100 − p) = −p² + 100p.\n\nCon un precio de 70: R(70) = 70 · 30 = **2.100**. El máximo está en el vértice: p = −100/(−2) = **50**, con 50 entradas y una recaudación de 2.500.\n\n**Limitaciones:** solo se probaron precios de 10 a 40, y el 50 y el 70 quedan afuera de lo medido (eso es extrapolar); la gente puede dejar de ir de golpe si le parece caro; influye qué obra es, el día y la capacidad de la sala; y recaudar más no es lo mismo que ganar más, porque faltan los costos.',
    },
  },
];
