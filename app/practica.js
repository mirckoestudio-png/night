// ============================================================
// practica.js — lo que se practica en la pestaña Estudiar:
//   1. Simulacro: un examen con reloj que se corrige solo
//   2. SQL: una base de datos de verdad (SQLite) adentro de la página
//   3. Foto: le mostrás un ejercicio y Claude te da pistas, de a una
// Se carga antes que app.js y usa sus herramientas ($, el, avisar, E…).
// ============================================================

/* ---------- 1. Elegir qué practicar ---------- */

const MODOS = ['cronometro', 'simulacro', 'sql', 'foto'];
function mostrarModo(modo) {
  elegir('est-modo', modo);
  $('form-sesion').hidden = $('sesiones-card').hidden = modo !== 'cronometro';
  $('m-simulacro').hidden = modo !== 'simulacro';
  $('m-sql').hidden = modo !== 'sql';
  $('m-foto').hidden = modo !== 'foto';
  if (modo === 'simulacro') renderSimulacro();
  if (modo === 'sql') abrirSQL();
}
// Qué se practica en cada tema del plan: lo usa el botón "Ir a estudiar".
const modoDelTema = id => /^simulacro-[124]$/.test(id) ? 'simulacro' : /^sql-/.test(id) ? 'sql' : 'cronometro';

const boton = (texto, onclick, sec) => el('button', { type: 'button', className: 'btn' + (sec ? ' sec' : ''), textContent: texto, onclick });
// Un botón que pide un segundo toque antes de hacer algo que no se puede deshacer.
function botonSeguro(texto, confirmar, hacer, sec) {
  const b = boton(texto, () => {
    const pregunta = confirmar();
    if (pregunta && !b.dataset.listo) { b.dataset.listo = 1; b.textContent = pregunta; setTimeout(() => { delete b.dataset.listo; b.textContent = texto; }, 5000); return; }
    hacer(b);
  }, sec);
  return b;
}
const anotarRepaso = texto => agregarFila('capturas', { fecha: hoy(), texto, tipo: 'tarea', hecha: false, creado: Date.now() }).then(ok => { if (ok) avisar('Anotado en tus tareas pendientes.'); });

/* ---------- 2. Simulacro ---------- */

// El examen en curso queda en este dispositivo hasta que lo entregás: si se cierra Night, seguís donde estabas.
const Sim = {
  viendo: null, reloj: null,
  leer() { try { return JSON.parse(localStorage.getItem('night-simulacro')); } catch { return this.memoria || null; } },
  anotar(x) { this.memoria = x; try { if (x) localStorage.setItem('night-simulacro', JSON.stringify(x)); else localStorage.removeItem('night-simulacro'); } catch { /* sin memoria local: queda solo mientras Night esté abierta */ } },
};
const simPorId = id => SIMULACROS.find(s => s.id === id);

const contestada = (p, r) => r != null && r !== '' && (!p.huecos || p.huecos.every((_, i) => r[i] != null && r[i] !== ''));
// "11.100", "11100", "$ 11.100" y "11100,0" son el mismo número escrito a la argentina.
function aNumero(t) {
  const s = String(t).replace(/[^\d.,−-]/g, '').replace('−', '-').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  return s === '' ? NaN : Number(s);
}
function acerto(p, r) {
  if (!contestada(p, r)) return false;
  if (p.op) return r === p.ok;
  if (p.vf !== undefined) return r === p.vf;
  if (p.num !== undefined) return Math.abs(aNumero(r) - p.num) < 0.01;
  return p.huecos.every((h, i) => r[i] === h.ok);
}
function enTexto(p, r) {
  if (r == null || r === '') return 'sin contestar';
  if (p.op) return p.op[r];
  if (p.vf !== undefined) return r ? 'Verdadero' : 'Falso';
  if (p.num !== undefined) return typeof r === 'number' ? r.toLocaleString('es-AR') : r;
  return p.huecos.map((h, i) => h.antes + ' ' + (r[i] == null ? '…' : h.op[r[i]])).join(' · ');
}
const correcta = p => enTexto(p, p.op ? p.ok : p.vf !== undefined ? p.vf : p.num !== undefined ? p.num : p.huecos.map(h => h.ok));

// Un gráfico chico: ejes de −5 a 5 y la función.
function dibujarFuncion(f) {
  const NS = 'http://www.w3.org/2000/svg', L = 22, px = v => (v + 5) * L, py = v => (5 - v) * L;
  const nodo = (tag, attrs, texto) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (texto) n.textContent = texto; return n; };
  const svg = nodo('svg', { viewBox: '-4 -4 228 228', class: 'grafico', role: 'img', 'aria-label': 'Gráfico de una recta en los ejes x e y' });
  for (let i = -5; i <= 5; i++) {
    const c = i ? 'grilla' : 'eje';
    svg.append(nodo('line', { x1: px(i), x2: px(i), y1: 0, y2: 220, class: c }), nodo('line', { y1: py(i), y2: py(i), x1: 0, x2: 220, class: c }));
    if (i && i % 2 === 0) svg.append(nodo('text', { x: px(i), y: py(0) + 13, 'text-anchor': 'middle' }, String(i).replace('-', '−')), nodo('text', { x: px(0) - 5, y: py(i) + 4, 'text-anchor': 'end' }, String(i).replace('-', '−')));
  }
  const d = [];
  for (let x = -5; x <= 5.001; x += 0.05) if (Math.abs(f(x)) <= 5) d.push(px(x).toFixed(1) + ' ' + py(f(x)).toFixed(1));
  svg.append(nodo('path', { d: 'M' + d.join('L'), class: 'curva' }));
  return svg;
}
const tablaDatos = t => el('div', { className: 'scroll datos' }, el('table', null,
  el('thead', null, el('tr', null, ...t[0].map(c => el('th', { textContent: c })))),
  el('tbody', null, ...t.slice(1).map(f => el('tr', null, ...f.map(c => el('td', { textContent: c })))))));
const cuerpoPregunta = p => [p.tabla && tablaDatos(p.tabla), p.grafico && dibujarFuncion(p.grafico)];

function renderSimulacro() {
  clearInterval(Sim.reloj);
  const curso = Sim.leer(), cont = $('m-simulacro');
  if (curso && simPorId(curso.id)) return cont.replaceChildren(...vistaExamen(simPorId(curso.id), curso));
  const fila = Sim.viendo && E.simulacros.find(x => x.id === Sim.viendo);
  // Al volver a dibujar, lo que tenías desplegado sigue desplegado.
  const abiertos = [...cont.querySelectorAll('details')].map(d => d.open);
  cont.replaceChildren(...(fila ? vistaResultado(simPorId(fila.simulacro), fila) : vistaLista()));
  if (fila && Sim.dibujado === fila.id) cont.querySelectorAll('details').forEach((d, i) => { d.open = !!abiertos[i]; });
  Sim.dibujado = fila ? fila.id : null;
}

function vistaLista() {
  return [el('article', { className: 'card' },
    el('p', { className: 'etiqueta', textContent: 'Ingreso de la LAyGD' }),
    el('h2', { textContent: 'Simulacros' }),
    el('p', { textContent: 'Cada uno trae 15 preguntas y un problema a desarrollar. Hacelo de corrido, sin apuntes y con papel, lápiz y calculadora.' }),
    el('p', { className: 'nota', textContent: 'Las preguntas son inventadas, con el estilo de las autoevaluaciones de 2026. Cuántas trae el examen real, cuánto dura y con qué puntaje se aprueba está por confirmar.' }),
    ...SIMULACROS.map(s => {
      const hechos = E.simulacros.filter(x => x.simulacro === s.id).sort((a, b) => b.creado - a.creado), t = PLAN_TEMAS[s.plan];
      return el('section', { className: 'sim-item' },
        el('h3', { textContent: s.nombre }),
        el('p', { className: 'nota', textContent: 'En tu plan: ' + fechaLarga(t.fecha) + ' · ' + s.minutos + ' minutos' }),
        el('ul', { className: 'lista' }, ...hechos.map(x => el('li', null, el('span', { className: 'txt', textContent: diaCorto(x.fecha) + ': ' + x.puntos + ' de ' + x.total + ' en ' + minutosTexto(x.minutos) }), boton('Ver', () => { Sim.viendo = x.id; renderSimulacro(); scrollTo(0, 0); }, true)))),
        el('div', { className: 'fila' }, botonSeguro(hechos.length ? 'Hacerlo de nuevo' : 'Empezar', () => hoy() < t.fecha && !hechos.length ? 'Faltan temas por ver. ¿Empezar igual?' : '', () => {
          Sim.viendo = null; Sim.anotar({ id: s.id, inicio: Date.now(), r: {}, dev: '' }); renderSimulacro(); scrollTo(0, 0);
        }, hechos.length > 0)));
    }))];
}

function vistaExamen(s, curso) {
  const guardar = () => { Sim.anotar(curso); cuenta(); };
  const reloj = el('b', { className: 'sim-reloj' }), avance = el('span', { className: 'nota' });
  const cuenta = () => { avance.textContent = s.preguntas.filter((p, i) => contestada(p, curso.r[i])).length + ' de ' + s.preguntas.length + ' contestadas'; };
  const tic = () => {
    const quedan = s.minutos * 60 - Math.floor((Date.now() - curso.inicio) / 1000), a = Math.abs(quedan);
    const t = Math.floor(a / 60) >= 600 ? 'más de 10 h' : dos(Math.floor(a / 60)) + ':' + dos(a % 60);
    reloj.textContent = quedan >= 0 ? t : 'Te pasaste ' + t;
    reloj.classList.toggle('tarde', quedan < 0);
  };
  tic(); cuenta(); Sim.reloj = setInterval(tic, 1000);

  const pregunta = (p, i) => {
    const nombre = s.id + '-' + i;
    const opciones = (textos, valores) => el('div', { className: 'opciones' }, ...textos.map((t, k) => el('label', { className: 'opcion' },
      el('input', { type: 'radio', name: nombre, checked: curso.r[i] === valores[k], onchange: () => { curso.r[i] = valores[k]; guardar(); } }), el('span', { textContent: t }))));
    let campo;
    if (p.op) campo = opciones(p.op, p.op.map((_, k) => k));
    else if (p.vf !== undefined) campo = opciones(['Verdadero', 'Falso'], [true, false]);
    else if (p.num !== undefined) {
      campo = el('input', { id: nombre, inputMode: 'text', autocomplete: 'off', placeholder: 'Escribí el número', value: curso.r[i] || '', oninput: ev => { curso.r[i] = ev.target.value; guardar(); } });
      campo.setAttribute('aria-label', 'Respuesta de la pregunta ' + (i + 1));
    } else campo = el('div', { className: 'huecos' }, ...p.huecos.map((h, k) => {
      const sel = el('select', { onchange: ev => { const r = [...(curso.r[i] || p.huecos.map(() => null))]; r[k] = ev.target.value === '' ? null : Number(ev.target.value); curso.r[i] = r; guardar(); } },
        el('option', { value: '', textContent: 'Elegí…' }), ...h.op.map((o, n) => el('option', { value: String(n), textContent: o })));
      sel.value = curso.r[i] && curso.r[i][k] != null ? String(curso.r[i][k]) : '';
      return el('label', null, el('span', { textContent: h.antes }), sel);
    }));
    return el('fieldset', { className: 'card pregunta-sim' }, el('legend', { textContent: 'Pregunta ' + (i + 1) }), el('p', { className: 'enunciado', textContent: p.p }), ...cuerpoPregunta(p), campo);
  };

  const dev = el('textarea', { id: 'sim-dev', rows: 10, value: curso.dev, placeholder: 'Escribí tu respuesta con las cuentas que hiciste.', oninput: ev => { curso.dev = ev.target.value; guardar(); } });
  dev.setAttribute('aria-label', 'Tu desarrollo');
  const entregar = async b => {
    const puntos = s.preguntas.filter((p, i) => acerto(p, curso.r[i])).length;
    b.disabled = true;
    const ref = await agregarFila('simulacros', {
      fecha: hoy(), simulacro: s.id, puntos, total: s.preguntas.length, minutos: Math.min(600, Math.max(1, Math.round((Date.now() - curso.inicio) / 60000))),
      respuestas: JSON.stringify(s.preguntas.map((_, i) => curso.r[i] ?? null)), desarrollo: curso.dev.trim(), causas: '{}', criterios: '[]', comentarios: '', creado: Date.now(),
    });
    b.disabled = false;
    if (!ref) return; // no se pudo guardar: el examen sigue en este dispositivo
    // El tiempo cuenta como estudio, salvo que ya lo esté midiendo el cronómetro. Tope: 30 minutos más que el examen, por si quedó abierto.
    const usados = Math.min(s.minutos + 30, Math.max(1, Math.round((Date.now() - curso.inicio) / 60000)));
    if (E.estado.crono && E.estado.crono.inicio) avisar('El cronómetro sigue andando: guardá ahí el tiempo del simulacro.');
    else if (await agregarFila('estudio', { fecha: hoy(), tema: 'Ingreso', minutos: usados, concentracion: null, nota: s.nombre + ': ' + puntos + ' de ' + s.preguntas.length, creado: Date.now() })) avisar('Se sumaron ' + minutosTexto(usados) + ' a tu estudio de hoy.');
    Sim.anotar(null); Sim.viendo = ref.id; renderSimulacro(); scrollTo(0, 0);
  };
  return [
    el('div', { className: 'sim-barra' }, reloj, avance),
    ...s.preguntas.map(pregunta),
    el('article', { className: 'card' }, el('h2', { textContent: 'Problema a desarrollar' }), el('p', { textContent: s.desarrollo.texto }), tablaDatos(s.desarrollo.tabla),
      el('ol', null, ...s.desarrollo.pedidos.map(t => el('li', { textContent: t }))), dev),
    el('div', { className: 'fila' },
      botonSeguro('Entregar', () => {
        const faltan = s.preguntas.filter((p, i) => !contestada(p, curso.r[i])).length + (curso.dev.trim() ? 0 : 1);
        return faltan ? 'Te ' + (faltan === 1 ? 'falta 1' : 'faltan ' + faltan) + '. ¿Entregar igual?' : '';
      }, entregar),
      botonSeguro('Abandonar', () => '¿Borrar lo contestado?', () => { Sim.anotar(null); renderSimulacro(); scrollTo(0, 0); }, true)),
  ];
}

const CAUSAS = ['No sabía el tema', 'Leí mal', 'Me equivoqué en la cuenta'];
function vistaResultado(s, fila) {
  const r = JSON.parse(fila.respuestas), causas = JSON.parse(fila.causas), criterios = JSON.parse(fila.criterios);
  const mal = s.preguntas.map((p, i) => i).filter(i => !acerto(s.preguntas[i], r[i]));
  const temas = [...new Set(mal.map(i => s.preguntas[i].tema))].map(t => ({ t, n: mal.filter(i => s.preguntas[i].tema === t).length })).sort((a, b) => b.n - a.n);
  const chips = (textos, valor, alElegir, clase, nombre) => {
    const c = el('div', { className: clase }, ...textos.map((t, k) => {
      const b = el('button', { type: 'button', textContent: t, onclick: () => alElegir(k) });
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(valor === k));
      return b;
    }));
    c.setAttribute('role', 'radiogroup'); c.setAttribute('aria-label', nombre);
    return c;
  };
  const suma2 = SIM_CRITERIOS.reduce((n, _, k) => n + (criterios[k] || 0), 0);
  const detalle = i => {
    const p = s.preguntas[i], ok = acerto(p, r[i]);
    return el('div', { className: 'correccion' },
      el('p', { className: 'etiqueta', textContent: 'Pregunta ' + (i + 1) + ' · ' + SIM_TEMAS[p.tema][0] }), el('p', { className: 'enunciado', textContent: p.p }), ...cuerpoPregunta(p),
      !ok && el('p', null, el('b', { textContent: 'Pusiste: ' }), enTexto(p, r[i])),
      el('p', null, el('b', { textContent: ok ? 'Bien: ' : 'Era: ' }), correcta(p)),
      el('p', { className: 'respuesta', textContent: p.por }),
      !ok && el('p', { className: 'lbl', textContent: '¿Qué pasó?' }),
      !ok && chips(CAUSAS, causas[i], k => cambiar('simulacros', fila.id, { causas: JSON.stringify({ ...causas, [i]: k }) }), 'chips', 'Qué pasó en la pregunta ' + (i + 1)));
  };
  const bien = s.preguntas.map((_, i) => i).filter(i => !mal.includes(i));
  return [
    el('article', { className: 'card foco' },
      el('p', { className: 'etiqueta', textContent: s.nombre + ' · ' + diaCorto(fila.fecha) }),
      el('h2', { textContent: fila.puntos + ' de ' + fila.total + ' bien' }),
      el('p', { textContent: 'Tardaste ' + minutosTexto(fila.minutos) + '. Problema a desarrollar: ' + (criterios.length ? suma2 + ' de ' + SIM_CRITERIOS.length * 2 + '.' : 'falta corregirlo, está más abajo.') }),
      el('div', { className: 'fila' }, boton('Volver a los simulacros', () => { Sim.viendo = null; renderSimulacro(); scrollTo(0, 0); }, true))),
    temas.length > 0 && el('article', { className: 'card' }, el('h2', { textContent: 'Qué repasar' }),
      el('ul', { className: 'lista' }, ...temas.map(({ t, n }) => el('li', null, el('span', { className: 'txt', textContent: SIM_TEMAS[t][0] + ': ' + (n === 1 ? '1 error' : n + ' errores') }), boton('Apunte', () => irAlApunte(SIM_TEMAS[t][1]), true)))),
      el('div', { className: 'fila' }, boton('Anotarlo como tarea', () => anotarRepaso('Repasar por el ' + s.nombre.toLowerCase() + ': ' + temas.map(x => SIM_TEMAS[x.t][0].toLowerCase()).join(', ')), true))),
    el('article', { className: 'card' }, el('h2', { textContent: mal.length ? 'Tus errores' : 'Sin errores' }), !mal.length && el('p', { textContent: 'Contestaste bien las ' + fila.total + ' preguntas.' }), ...mal.map(detalle),
      bien.length > 0 && el('details', null, el('summary', { textContent: 'Ver las que hiciste bien (' + bien.length + ')' }), ...bien.map(detalle))),
    el('article', { className: 'card' }, el('h2', { textContent: 'Problema a desarrollar' }), el('p', { textContent: s.desarrollo.texto }), tablaDatos(s.desarrollo.tabla),
      el('ol', null, ...s.desarrollo.pedidos.map(t => el('li', { textContent: t }))),
      el('p', { className: 'lbl', textContent: 'Lo que escribiste' }), el('p', { className: 'respuesta escrito', textContent: fila.desarrollo || 'No lo hiciste.' }),
      el('details', null, el('summary', { textContent: 'Ver una respuesta posible' }), el('div', { className: 'md' }, ...mdANodos(s.desarrollo.modelo, ''))),
      el('p', { className: 'lbl', textContent: 'Corregilo: 0 = falta, 1 = a medias, 2 = está' }),
      ...SIM_CRITERIOS.map((c, k) => el('div', { className: 'criterio' }, el('span', { textContent: c }), chips(['0', '1', '2'], criterios[k], n => {
        const nuevos = SIM_CRITERIOS.map((_, j) => j === k ? n : criterios[j] ?? null);
        cambiar('simulacros', fila.id, { criterios: JSON.stringify(nuevos) });
      }, 'escala tres', c))),
      fila.comentarios && el('div', { className: 'respuesta md' }, ...mdANodos(fila.comentarios, '')),
      IA.sample && fila.desarrollo && el('div', { className: 'fila' }, boton('Que lo corrija Claude', async ev => {
        const b = ev.currentTarget; b.disabled = true; b.textContent = 'Corrigiendo…';
        try { const c = await corregirDesarrollo(s, fila.desarrollo); await Datos.actualizar('simulacros', fila.id, { criterios: JSON.stringify(c.puntos), comentarios: c.comentario }); }
        catch (e) { avisar(mensajeErrorIA(e, false) || 'No se pudo corregir.'); }
        b.disabled = false; b.textContent = 'Que lo corrija Claude';
      }, true))),
  ].filter(Boolean);
}

/* ---------- 3. SQL ---------- */

// Una copia nueva de la base, con los datos originales. "mis_sesiones" son tus sesiones de verdad.
const Lab = { SQL: null, cargando: null, libre: null, intentos: 0, ultima: null };
function cargarSQLite() {
  return Lab.cargando = Lab.cargando || new Promise((si, no) => {
    const s = document.createElement('script');
    s.src = 'lib/sql-asm.js'; s.onload = () => initSqlJs().then(si, no); s.onerror = no;
    document.head.append(s);
  }).then(SQL => { Lab.SQL = SQL; }).catch(e => { Lab.cargando = null; throw e; });
}
function baseNueva() {
  const db = new Lab.SQL.Database();
  db.exec('PRAGMA foreign_keys = ON;' + CEREBRO.sql.datos + ';CREATE TABLE mis_sesiones (fecha TEXT, tema TEXT, minutos INTEGER, concentracion INTEGER);');
  for (const s of E.estudio) db.run('INSERT INTO mis_sesiones VALUES (?, ?, ?, ?)', [s.fecha, s.tema, s.minutos, s.concentracion ?? null]);
  return db;
}
// Corre una o varias consultas y devuelve la última tabla (hasta 300 filas) o cuántas filas cambiaron.
const TOPE = 300;
function correr(db, sql) {
  let tabla = null;
  const total = () => db.exec('SELECT total_changes()')[0].values[0][0], antes = total();
  for (const st of db.iterateStatements(sql)) {
    const columnas = st.getColumnNames(), filas = [];
    try {
      let hay = st.step();
      for (; hay && filas.length < TOPE; hay = st.step()) filas.push(st.get());
      if (columnas.length) tabla = { columnas, filas, cortada: hay };
    } finally { st.reset(); }
  }
  return tabla || { cambios: total() - antes };
}
// Los teclados del celular cambian las comillas por unas "lindas" que SQL no entiende.
const limpiarSQL = t => t.replace(/[‘’´]/g, "'").replace(/[“”]/g, '"').replace(/\u00a0/g, ' ').trim();

const ERRORES_SQL = [
  [/no such table: (.+)/, m => 'No existe la tabla "' + m[1] + '". Mirá los nombres en "Ver las tablas".'],
  [/no such column: (.+)/, m => 'No existe la columna "' + m[1] + '". Si es un texto, va entre comillas simples: \'así\'.'],
  [/no such function: (.+)/, m => 'No existe la función "' + m[1] + '".'],
  [/near "(.+?)": syntax error/, m => 'SQL se perdió cerca de "' + m[1] + '". Revisá esa palabra y lo que está justo antes: puede haber un error de tipeo, faltar o sobrar una coma, o estar en otro orden.'],
  [/incomplete input/, () => 'La consulta está incompleta: falta algo al final (un paréntesis, una comilla o un valor).'],
  [/unrecognized token/, () => 'Hay un símbolo que SQL no entiende. Suele ser una comilla sin cerrar.'],
  [/ambiguous column name: (.+)/, m => 'Las dos tablas tienen una columna "' + m[1] + '". Aclará de cuál: tabla.' + m[1] + '.'],
  [/misuse of aggregate/, () => 'Usaste una función como COUNT o SUM donde no va. Para filtrar grupos se usa HAVING, no WHERE.'],
  [/UNIQUE constraint failed: (.+)/, m => 'Regla UNIQUE: ya hay una fila con ese valor en ' + m[1] + '.'],
  [/NOT NULL constraint failed: (.+)/, m => 'Regla NOT NULL: falta un valor en ' + m[1] + '.'],
  [/CHECK constraint failed/, () => 'Regla CHECK: ese valor no cumple la condición de la tabla.'],
  [/FOREIGN KEY constraint failed/, () => 'Clave foránea: estás apuntando a una fila que no existe, o borrando una que otra tabla usa.'],
  [/already exists/, () => 'Eso ya existe. Podés tocar "Volver a los datos originales".'],
];
function errorSQL(e) {
  const t = String(e && e.message || e);
  for (const [re, f] of ERRORES_SQL) { const m = t.match(re); if (m) return f(m); }
  return t;
}

// ¿El resultado dice lo mismo que la solución? No importan los nombres ni el orden de las columnas, y en los decimales se acepta otro redondeo.
// En algunos ejercicios la solución muestra columnas de más: alcanza con las primeras (n).
const COLUMNAS_MINIMAS = { 6: 1, 7: 1, 8: 1, 13: 1, 14: 1, 15: 1, 19: 1 };
function coincide(tuya, sol, ej) {
  if (!tuya.filas || tuya.filas.length !== sol.filas.length) return false;
  const igual = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 0.051 : a === b;
  const contiene = (fila, pedida) => { const r = [...fila]; return pedida.every(x => { const i = r.findIndex(y => igual(x, y)); if (i < 0) return false; r.splice(i, 1); return true; }); };
  const pedidas = sol.filas.map(f => f.slice(0, COLUMNAS_MINIMAS[ej.n] || f.length));
  if (/order by/i.test(ej.solucion)) return pedidas.every((f, i) => contiene(tuya.filas[i], f));
  const quedan = [...tuya.filas];
  return pedidas.every(f => { const i = quedan.findIndex(x => contiene(x, f)); if (i < 0) return false; quedan.splice(i, 1); return true; });
}

const ejercicioSQL = () => CEREBRO.sql.ejercicios.find(e => String(e.n) === $('sql-ej').value);
const sqlHechos = () => new Set(E.sql.map(x => x.id));

async function abrirSQL() {
  listarEjercicios();
  if (Lab.SQL) return;
  $('sql-correr').disabled = true; $('sql-estado').textContent = 'Preparando la base de datos…';
  try { await cargarSQLite(); Lab.libre = baseNueva(); $('sql-estado').textContent = ''; $('sql-correr').disabled = false; verTablas(); }
  catch { $('sql-estado').textContent = 'No se pudo abrir la base de datos. Revisá tu conexión y volvé a entrar.'; }
}
function verTablas() {
  const db = Lab.libre, tablas = db.exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")[0];
  $('sql-tablas').replaceChildren(...(tablas ? tablas.values : []).map(([n]) => el('p', null, el('b', { textContent: n }), ': ' + db.exec('SELECT name FROM pragma_table_info(?)', [n])[0].values.join(', '))));
}
function listarEjercicios() {
  const hechos = sqlHechos(), sel = $('sql-ej'), valor = sel.value;
  const niveles = [...new Set(CEREBRO.sql.ejercicios.map(e => e.nivel))];
  sel.replaceChildren(el('option', { value: 'libre', textContent: 'Práctica libre' }), ...niveles.map(n => el('optgroup', { label: n }, ...CEREBRO.sql.ejercicios.filter(e => e.nivel === n).map(e => el('option', { value: String(e.n), textContent: (hechos.has('ej-' + e.n) ? '✓ ' : '') + e.n + '. ' + e.texto.replace(/[*`]/g, '').slice(0, 60) })))));
  const primero = CEREBRO.sql.ejercicios.find(e => !hechos.has('ej-' + e.n));
  sel.value = valor || (primero ? String(primero.n) : 'libre');
  $('sql-cuenta').textContent = CEREBRO.sql.ejercicios.filter(e => hechos.has('ej-' + e.n)).length + ' de ' + CEREBRO.sql.ejercicios.length + ' ejercicios resueltos';
  if (!valor) elegirEjercicio();
}
function elegirEjercicio() {
  const e = ejercicioSQL();
  Lab.intentos = 0; Lab.ultima = null;
  $('sql-enunciado').replaceChildren(...mdANodos(e ? e.texto : 'Escribí la consulta que quieras. Acá los cambios quedan mientras tengas Night abierta: podés crear tablas, cargar datos y borrar sin miedo. La tabla `mis_sesiones` tiene tus sesiones de estudio de los últimos 60 días.', ''));
  $('sql-pista').hidden = $('sql-solucion').hidden = !e;
  $('sql-solucion').disabled = true; $('sql-reiniciar').hidden = !!e; $('sql-duda').hidden = true;
  $('sql-ayuda').replaceChildren(); $('sql-salida').replaceChildren(); $('sql-estado').textContent = '';
}
async function correrSQL() {
  const sql = limpiarSQL($('sql-texto').value), e = ejercicioSQL(), estado = $('sql-estado');
  if (!sql) { estado.textContent = 'Escribí una consulta primero.'; return; }
  if (!Lab.SQL) return;
  Lab.intentos++; $('sql-solucion').disabled = false; $('sql-salida').replaceChildren();
  // En los ejercicios, cada intento arranca con los datos originales. En la práctica libre, los cambios quedan.
  const db = e ? baseNueva() : Lab.libre;
  let r;
  try { r = correr(db, sql); }
  catch (x) { estado.textContent = errorSQL(x); Lab.ultima = { sql, error: String(x.message || x) }; $('sql-duda').hidden = !IA.sample; if (!e) verTablas(); else db.close(); return; }
  if (r.columnas) $('sql-salida').append(tablaResultado(r));
  const filas = r.columnas ? (r.cortada ? 'Las primeras ' + TOPE + ' filas.' : r.filas.length === 1 ? '1 fila.' : r.filas.length + ' filas.') : r.cambios ? 'Listo: ' + (r.cambios === 1 ? 'cambió 1 fila.' : 'cambiaron ' + r.cambios + ' filas.') : 'Listo. No cambió ninguna fila.';
  Lab.ultima = { sql, filas };
  if (!e) { estado.textContent = filas; verTablas(); $('sql-duda').hidden = !IA.sample; return; }
  db.close();
  const limpia = baseNueva(), sol = correr(limpia, e.solucion), ok = coincide(r, sol, e);
  limpia.close();
  $('sql-duda').hidden = ok || !IA.sample;
  estado.textContent = filas + ' ' + (ok ? '¡Bien! Da lo mismo que la solución.'
    : !r.columnas ? 'Este ejercicio pide mostrar datos, con SELECT.'
    : r.filas.length !== sol.filas.length ? 'La solución tiene ' + sol.filas.length + '.'
    : /order by/i.test(e.solucion) ? 'La cantidad está bien, pero los datos o el orden no son los de la solución.' : 'La cantidad está bien, pero los datos o las columnas no son los de la solución.');
  if (ok) {
    if (e.nota) $('sql-ayuda').replaceChildren(...mdANodos(e.nota, 'estudios/sql/ejercicios.md'));
    if (!sqlHechos().has('ej-' + e.n) && Datos.raiz) try { await Datos.guardar('sql', 'ej-' + e.n, { consulta: sql.slice(0, 2000), intentos: Lab.intentos, fecha: hoy(), creado: Date.now() }); } catch { avisar('Está bien, pero no se pudo guardar. Revisá tu conexión.'); }
  }
}
const tablaResultado = r => el('div', { className: 'scroll datos', tabIndex: 0 }, el('table', null,
  el('thead', null, el('tr', null, ...r.columnas.map(c => el('th', { textContent: c })))),
  el('tbody', null, ...r.filas.map(f => el('tr', null, ...f.map(v => el('td', { textContent: v === null ? 'NULL' : String(v), className: v === null ? 'nulo' : '' })))))));

async function dudaSQL() {
  const e = ejercicioSQL(), u = Lab.ultima, b = $('sql-duda');
  if (!u) return;
  b.disabled = true;
  const caja = el('div', { className: 'respuesta md' }, 'Pensando…');
  $('sql-ayuda').replaceChildren(caja);
  try { caja.replaceChildren(...mdANodos(await ayudaSQL(e, u, ({ text }) => { caja.textContent = text; }), '')); }
  catch (x) { caja.textContent = mensajeErrorIA(x, false) || 'No se pudo.'; }
  b.disabled = false;
}

/* ---------- 4. Foto de un ejercicio ---------- */

const Foto = { imagen: null, turnos: [], pistas: 0, ctl: null };
// Achica la foto antes de mandarla: alcanza para leerla y viaja más rápido.
async function achicar(archivo) {
  const url = URL.createObjectURL(archivo), img = new Image();
  try {
    img.src = url; await img.decode();
    const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((si, no) => c.toBlob(b => b ? si(b) : no(new Error('foto')), 'image/jpeg', 0.85));
  } finally { URL.revokeObjectURL(url); }
}
async function elegirFoto(ev) {
  const archivo = ev.target.files[0];
  ev.target.value = '';
  if (!archivo) return;
  try { Foto.imagen = await achicar(archivo); } catch { avisar('No pude abrir esa foto. Probá con otra, o con una captura de pantalla.'); return; }
  if (Foto.url) URL.revokeObjectURL(Foto.url);
  Foto.url = URL.createObjectURL(Foto.imagen);
  if (Foto.ctl) Foto.ctl.abort();
  Foto.turnos = []; Foto.pistas = 0;
  $('foto-vista').src = Foto.url; $('foto-vista').hidden = false;
  $('foto-charla').replaceChildren(); renderFoto();
}
function renderFoto() {
  const hay = !!Foto.imagen, ocupado = !!Foto.ctl;
  $('foto-elegir').textContent = hay ? 'Cambiar la foto' : 'Sacar o elegir una foto';
  $('foto-pasos').hidden = !hay;
  $('foto-pista').textContent = Foto.pistas ? 'Otra pista' : 'Dame una pista';
  $('foto-pista').disabled = $('foto-revisar').disabled = ocupado;
  $('foto-solucion').disabled = ocupado || Foto.pistas < 2;
  $('foto-nota').textContent = Foto.pistas < 2 ? 'La solución se habilita después de 2 pistas.' : 'Ya podés ver la solución, pero probá una vez más.';
}
async function pedirFoto(tipo) {
  if (!IA.sample) { avisar(mensajeErrorIA({ code: 'not_granted' }, false)); return; }
  const texto = $('foto-intento').value.trim();
  if (tipo === 'revisar' && !texto) { avisar('Escribí qué hiciste hasta ahora, y lo reviso.'); $('foto-intento').focus(); return; }
  const limites = await IA.sample.limits().catch(() => ({}));
  if (!limites.images) { avisar('Acá Claude no puede ver fotos. Actualizá la app de Claude y probá de nuevo.'); return; }
  const pedido = { pista: 'Dame la próxima pista, una sola.', revisar: 'Revisá lo que hice hasta ahora y decime si voy bien.', solucion: 'Ahora sí, mostrame la solución completa.' }[tipo] + (texto ? '\n\nLo que hice o pensé: ' + texto : '');
  const turnos = [...Foto.turnos, { role: 'user', content: pedido }];
  const ctl = Foto.ctl = new AbortController(); renderFoto();
  const caja = el('div', { className: 'msg night md', textContent: 'Pensando…' });
  $('foto-charla').append(...[texto && el('div', { className: 'msg yo', textContent: texto }), caja].filter(Boolean));
  caja.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  try {
    const r = await tutorFoto(turnos, Foto.imagen, { signal: ctl.signal, onText: ({ text }) => { caja.textContent = text; } });
    caja.replaceChildren(...mdANodos(r, ''));
    Foto.turnos = [...turnos, { role: 'assistant', content: r }];
    if (tipo === 'pista') Foto.pistas++;
    $('foto-intento').value = '';
  } catch (e) { caja.textContent = mensajeErrorIA(e, false) || 'Cancelado.'; }
  if (Foto.ctl === ctl) Foto.ctl = null; // si cambiaste la foto mientras tanto, ya hay otra en curso
  renderFoto();
}

/* ---------- 5. Conectar los botones ---------- */

function prepararPractica() {
  grupo('est-modo', [{ texto: 'Cronómetro', valor: 'cronometro' }, { texto: 'Simulacro', valor: 'simulacro' }, { texto: 'SQL', valor: 'sql' }, { texto: 'Foto', valor: 'foto' }], mostrarModo);
  mostrarModo(Sim.leer() ? 'simulacro' : 'cronometro'); // si dejaste un simulacro a medias, se abre ahí
  $('sql-ej').addEventListener('change', () => { $('sql-texto').value = ''; elegirEjercicio(); });
  $('sql-correr').addEventListener('click', correrSQL);
  $('sql-texto').addEventListener('keydown', ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); correrSQL(); } });
  $('sql-pista').addEventListener('click', () => $('sql-ayuda').replaceChildren(el('div', { className: 'respuesta md' }, ...mdANodos(ejercicioSQL().pista, ''))));
  $('sql-solucion').addEventListener('click', () => { const e = ejercicioSQL(); $('sql-ayuda').replaceChildren(el('div', { className: 'respuesta md' }, el('pre', null, el('code', { textContent: e.solucion })), ...(e.nota ? mdANodos(e.nota, 'estudios/sql/ejercicios.md') : []))); });
  $('sql-duda').addEventListener('click', dudaSQL);
  $('sql-reiniciar').addEventListener('click', () => { if (!Lab.SQL) return; Lab.libre.close(); Lab.libre = baseNueva(); verTablas(); $('sql-salida').replaceChildren(); $('sql-estado').textContent = 'La base volvió a los datos originales.'; });
  $('foto-elegir').addEventListener('click', () => $('foto-archivo').click());
  $('foto-archivo').addEventListener('change', elegirFoto);
  for (const t of ['pista', 'revisar', 'solucion']) $('foto-' + t).addEventListener('click', () => pedirFoto(t));
  renderFoto();
}
