// ============================================================
// app.js — las pantallas y los botones de Night
// ------------------------------------------------------------
// Cómo funciona, en tres ideas:
//   1. Lo que llega de la base de datos se guarda en memoria, en el objeto E.
//   2. Cada vez que algo cambia, se vuelven a "dibujar" las pantallas (render).
//   3. Cada botón llama a Datos (para guardar) o a Claude (para hablar).
// ============================================================

/* ---------- 1. Herramientas chicas ---------- */

const $ = id => document.getElementById(id);

// Crea un elemento HTML. El texto entra siempre como TEXTO, nunca como
// código: así nadie puede meter HTML raro en la página (seguridad).
function el(tag, props, ...hijos) {
  const e = document.createElement(tag);
  if (props) Object.assign(e, props);
  for (const h of hijos) if (h != null && h !== false) e.append(h);
  return e;
}

const dos = n => String(n).padStart(2, '0');
// La fecha de tu computadora en formato AAAA-MM-DD (ej: 2026-12-11).
function fechaISO(d = new Date()) { return d.getFullYear() + '-' + dos(d.getMonth() + 1) + '-' + dos(d.getDate()); }
function aFecha(iso) { const [a, m, d] = iso.split('-').map(Number); return new Date(a, m - 1, d); }
function sumarDias(iso, n) { const d = aFecha(iso); d.setDate(d.getDate() + n); return fechaISO(d); }
function fechaLarga(iso) { return aFecha(iso).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }); }
function diaCorto(iso) { return aFecha(iso).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric' }); }
const hoy = () => fechaISO();

// Pequeñas funciones de "estadística": sumar una columna y sacar promedios.
const suma = (filas, campo) => filas.reduce((total, f) => total + (Number(f[campo]) || 0), 0);
const promedio = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
function minutosTexto(m) {
  if (m < 60) return m + ' min';
  const h = Math.floor(m / 60), r = m % 60;
  return h + ' h' + (r ? ' ' + r + ' min' : '');
}

// Un mensaje flotante abajo de la pantalla, con un botón opcional (ej: Deshacer).
let toastTimer;
function avisar(texto, accion, alAccionar) {
  const t = $('toast');
  t.replaceChildren(el('span', { textContent: texto }));
  if (accion) t.append(el('button', { type: 'button', className: 'toast-btn', textContent: accion, onclick: () => { t.hidden = true; alAccionar(); } }));
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, accion ? 6000 : 3500);
}
function mostrarAviso(texto) { $('aviso').textContent = texto; $('aviso').hidden = false; }
function ocultarAviso() { $('aviso').hidden = true; }

/* ---------- 2. El estado: lo que Night sabe ahora ---------- */

const E = { capturas: [], estudio: [], prioridades: [], cierres: [], carreras: [], temas: [], repasos: [], simulacros: [], sql: [], estado: {} };
const TEMAS = ['Lógica', 'Conjuntos', 'Excel', 'SQL', 'Modelado', 'Estadística', 'Matemática', 'Ingreso', 'Python', 'Otro'];

// Equivale a: SELECT * FROM tabla WHERE fecha = ...
const filasDe = (tabla, fecha) => E[tabla].filter(f => f.fecha === fecha);
const porCreado = (a, b) => (a.creado || 0) - (b.creado || 0);
const porOrden = (a, b) => (a.orden ?? 9) - (b.orden ?? 9) || porCreado(a, b);

/* ---------- 3. Grupos de botones (elegir una opción) ---------- */

function grupo(id, opciones, alElegir) {
  const cont = $(id);
  cont.replaceChildren(...opciones.map(o => {
    const valor = String(o.valor ?? o), b = el('button', { type: 'button', textContent: String(o.texto ?? o) });
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.dataset.valor = valor;
    b.onclick = () => { elegir(id, valor); if (alElegir) alElegir(valor); };
    return b;
  }));
}
function elegir(id, valor) { for (const b of $(id).children) b.setAttribute('aria-checked', String(valor != null && b.dataset.valor === String(valor))); }
function elegido(id) { const b = [...$(id).children].find(x => x.getAttribute('aria-checked') === 'true'); return b ? b.dataset.valor : null; }

/* ---------- 4. Guardar, cambiar y borrar (con mensajes claros) ---------- */

async function agregarFila(tabla, fila) {
  try { return await Datos.agregar(tabla, fila); }
  catch (e) {
    avisar(e && e.code === 'quota_exceeded' ? 'Se llenó el espacio de Night. Avisale a Claude y lo resolvemos.' : 'No se pudo guardar. Revisá tu conexión.');
    return null;
  }
}
async function cambiar(tabla, id, cambios) {
  try { await Datos.actualizar(tabla, id, cambios); } catch { avisar('No se pudo guardar. Revisá tu conexión.'); }
}
async function quitar(tabla, id) {
  const fila = E[tabla].find(f => f.id === id);
  if (!fila) return;
  try { await Datos.borrar(tabla, id); } catch { avisar('No se pudo borrar. Probá de nuevo.'); return; }
  const { id: _id, ...resto } = fila;
  avisar('Borrado.', 'Deshacer', () => Datos.guardar(tabla, id, resto).catch(() => avisar('No se pudo recuperar.')));
}

/* ---------- 5. Piezas de lista ---------- */

function botonBorrar(alBorrar) {
  const b = el('button', { type: 'button', className: 'x', textContent: '×', onclick: alBorrar });
  b.setAttribute('aria-label', 'Borrar');
  return b;
}
function casillero(hecha, alAlternar, nombre) {
  const chk = el('button', { type: 'button', className: 'check', onclick: alAlternar }, el('span', { className: 'caja' }));
  chk.setAttribute('role', 'checkbox');
  chk.setAttribute('aria-checked', String(!!hecha));
  chk.setAttribute('aria-label', nombre || 'Marcar como hecha');
  return chk;
}
function itemTarea(texto, hecha, alAlternar, alBorrar, etiqueta) {
  return el('li', { className: hecha ? 'hecha' : '' }, casillero(hecha, alAlternar), el('span', { className: 'txt', textContent: texto }), etiqueta, alBorrar && botonBorrar(alBorrar));
}
function itemCaptura(c, mostrarFecha) {
  const etiqueta = el('span', { className: 'tipo t-' + c.tipo, textContent: mostrarFecha ? diaCorto(c.fecha) : c.tipo });
  if (c.tipo === 'tarea') return itemTarea(c.texto, c.hecha, () => cambiar('capturas', c.id, { hecha: !c.hecha }), () => quitar('capturas', c.id), etiqueta);
  return el('li', null, el('span', { className: 'txt', textContent: c.texto }), etiqueta, botonBorrar(() => quitar('capturas', c.id)));
}
function numero(valor, etiqueta) { return el('div', { className: 'num' }, el('b', { textContent: valor }), el('span', { textContent: etiqueta })); }
const vacio = texto => el('li', { className: 'vacio', textContent: texto });

/* ---------- 6. La luna: tu progreso del día ---------- */

// 40 % prioridades cumplidas + 40 % estudio (180 minutos = completo) + 20 % cierre.
function progresoDelDia() {
  const h = hoy();
  const prios = filasDe('prioridades', h);
  const pPrio = prios.length ? prios.filter(p => p.hecha).length / prios.length : 0;
  const pEstudio = Math.min(suma(filasDe('estudio', h), 'minutos') / 180, 1);
  const pCierre = E.cierres.some(c => c.fecha === h) ? 1 : 0;
  return 0.4 * pPrio + 0.4 * pEstudio + 0.2 * pCierre;
}
// Dibuja la parte iluminada con dos arcos: el borde de la luna y la "sombra".
function dibujarLuna(f) {
  const r = 20, cx = 24, cy = 24;
  let d = '';
  if (f > 0.005) {
    const rx = (r * Math.abs(1 - 2 * f)).toFixed(2), barrido = f > 0.5 ? 1 : 0;
    d = `M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}A${rx} ${r} 0 0 ${barrido} ${cx} ${cy - r}Z`;
  }
  $('luna-luz').setAttribute('d', d);
  $('luna-num').textContent = Math.round(f * 100) + ' %';
}

/* ---------- 7. Pantalla HOY ---------- */

function renderHoy() {
  const h = hoy();
  const prios = filasDe('prioridades', h).sort(porOrden);
  const ses = filasDe('estudio', h);
  const cierre = E.cierres.find(c => c.fecha === h);

  $('llamado-cierre').hidden = !!cierre || new Date().getHours() < 19;
  $('hoy-numeros').replaceChildren(
    numero(minutosTexto(suma(ses, 'minutos')), 'de estudio hoy'),
    numero(prios.filter(p => p.hecha).length + ' de ' + prios.length, 'prioridades'),
    numero(cierre ? 'Hecho' : 'Pendiente', 'cierre del día'));

  $('prioridades').replaceChildren(...(prios.length
    ? prios.map(p => itemTarea(p.texto, p.hecha, () => cambiar('prioridades', p.id, { hecha: !p.hecha }), () => quitar('prioridades', p.id)))
    : [vacio('Todavía no hay prioridades para hoy. Se eligen en el cierre de la noche, o agregalas acá.')]));

  $('capturas').replaceChildren(...filasDe('capturas', h).sort(porCreado).reverse().map(c => itemCaptura(c, false)));
  const pendientes = E.capturas.filter(c => c.tipo === 'tarea' && !c.hecha && c.fecha < h).sort(porCreado);
  $('pendientes-titulo').hidden = !pendientes.length;
  $('pendientes').replaceChildren(...pendientes.map(c => itemCaptura(c, true)));
  renderFoco();
}

// Los temas del plan que marcaste como hechos se guardan en la tabla "temas": una fila por tema, con su mismo id ('logica-1').
const temaHecho = id => E.temas.some(t => t.id === id && t.hecho);
// Los temas del plan hasta hoy que todavía no marcaste, del más viejo al más nuevo (así vienen en plan.js).
const temasPendientes = h => Object.keys(PLAN_TEMAS).filter(id => PLAN_TEMAS[id].fecha <= h && !temaHecho(id));
function marcarTema(id, hecho) {
  Datos.guardar('temas', id, { fecha: PLAN_TEMAS[id].fecha, hecho, cambiado: Date.now() })
    .catch(() => avisar('No se pudo guardar. Revisá tu conexión.'));
}

// La tarjeta principal de Hoy muestra un tema por vez, el más viejo primero: lo pendiente de otro día
// va antes que lo de hoy, y cuando marcás el primer tema del día pasa al segundo.
function renderFoco() {
  const h = hoy(), antes = h < PLAN_SEMANAS[0].desde; // antes = todavía no empezó el plan: mostramos el primer tema
  const deHoy = temasDe(h), pend = antes ? [] : temasPendientes(h);
  const id = antes ? Object.keys(PLAN_TEMAS)[0] : pend[0] || deHoy[deHoy.length - 1];
  const tema = PLAN_TEMAS[id], fecha = tema ? tema.fecha : h, sem = semanaDe(fecha);
  const hecho = !!tema && temaHecho(id), atrasados = pend.filter(p => PLAN_TEMAS[p].fecha < h).length;
  const nombres = ids => ids.map(i => PLAN_TEMAS[i].tema).join(' · ');
  if (antes) $('foco-semana').textContent = 'Tu plan empieza el ' + fechaLarga(fecha);
  else if (fecha < h) $('foco-semana').textContent = 'Te quedó pendiente del ' + fechaLarga(fecha);
  else $('foco-semana').textContent = sem ? 'Semana ' + sem.n + ' de ' + PLAN_SEMANAS.length + (deHoy.length > 1 ? ' · Tema ' + (deHoy.indexOf(id) + 1) + ' de ' + deHoy.length + ' de hoy' : '') : 'Terminaste el plan de preparación';

  const b = $('foco-hecho');
  b.hidden = !tema || antes;
  b.textContent = hecho ? 'Desmarcar' : 'Ya lo hice';
  b.dataset.tema = id || '';
  $('foco-estudiar').dataset.tema = !antes && !hecho && id || '';
  const ap = $('foco-apunte'), ruta = tema && tema.apunte && MAZO.apuntes.some(a => a.ruta === tema.apunte) ? tema.apunte : '';
  ap.hidden = !ruta;
  ap.dataset.ruta = ruta;

  if (tema) {
    const otros = deHoy.filter(i => i !== id && !temaHecho(i)), manana = temasDe(sumarDias(h, 1));
    $('foco-tema').textContent = (antes ? 'Primer tema: ' : fecha < h ? '' : 'Hoy: ') + tema.tema;
    $('foco-hacer').textContent = !hecho ? tema.hacer : deHoy.length > 1 ? 'Ya hiciste los ' + deHoy.length + ' temas de hoy.' : 'Ya lo marcaste como hecho.';
    // Si es de otro día: cuántos quedaron atrasados y qué toca hoy (con su aviso, si tiene).
    $('foco-extra').textContent = fecha < h
      ? (atrasados === 1 ? 'Tenés 1 tema atrasado.' : 'Tenés ' + atrasados + ' temas atrasados.') + (otros.length ? ' Después, lo de hoy: ' + nombres(otros) + '.' : '') + otros.map(i => PLAN_TEMAS[i].extra ? ' ' + PLAN_TEMAS[i].extra : '').join('')
      : [!antes && tema.extra, antes ? '' : otros.length ? 'Después: ' + nombres(otros) + '.' : hecho && manana.length && 'Mañana: ' + nombres(manana) + '.'].filter(Boolean).join(' ');
  } else {
    $('foco-tema').textContent = 'Empieza la cursada';
    $('foco-hacer').textContent = 'Terminó el plan de preparación. Armá el plan de tu primer cuatrimestre: pedíselo a Claude con tu plan de estudios a mano.';
    $('foco-extra').textContent = '';
  }
  $('foco-prompt').textContent = promptEstudio(tema ? tema.tema : 'cómo organizar mi primer cuatrimestre', tema && tema.pista);
}

/* ---------- 8. Pantalla ESTUDIAR ---------- */

let relojIntervalo = null;

function renderEstudiar() {
  const ses = filasDe('estudio', hoy()).sort(porCreado).reverse();
  $('sesiones').replaceChildren(...(ses.length
    ? ses.map(s => el('li', null,
        el('span', { className: 'txt' },
          el('b', { textContent: s.tema }),
          ' · ' + minutosTexto(s.minutos) + (s.concentracion ? ' · concentración ' + s.concentracion + '/5' : ''),
          s.nota ? el('span', { className: 'nota bloque', textContent: s.nota }) : null),
        botonBorrar(() => quitar('estudio', s.id))))
    : [vacio('Todavía no registraste estudio hoy.')]));
  renderCrono();
}

function renderCrono() {
  const c = E.estado.crono, activo = !!(c && c.inicio);
  $('crono-card').classList.toggle('activo', activo);
  $('crono-btn').textContent = activo ? 'Terminar' : 'Empezar';
  $('crono-info').textContent = activo
    ? 'Estudiando ' + c.tema + '. Podés cerrar Night: el cronómetro sigue contando.'
    : 'Tocá Empezar cuando arranques. Al terminar, completás cómo te fue.';
  clearInterval(relojIntervalo);
  const tic = () => {
    const s = activo ? Math.max(0, Math.floor((Date.now() - c.inicio) / 1000)) : 0;
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    $('reloj').textContent = (h ? h + ':' + dos(m) : dos(m)) + ':' + dos(s % 60);
  };
  tic();
  if (activo) relojIntervalo = setInterval(tic, 1000);
}

function temaElegido() {
  const t = elegido('sesion-tema');
  return t === 'Otro' ? ($('sesion-otro').value.trim() || null) : t;
}

async function alternarCrono() {
  const c = E.estado.crono;
  if (c && c.inicio) {
    const min = Math.max(1, Math.round((Date.now() - c.inicio) / 60000));
    try { await Datos.guardarEstado({ ...E.estado, crono: null }); } catch { avisar('No se pudo detener. Probá de nuevo.'); return; }
    const conocido = TEMAS.includes(c.tema);
    elegir('sesion-tema', conocido ? c.tema : 'Otro');
    $('sesion-otro').hidden = conocido;
    if (!conocido) $('sesion-otro').value = c.tema;
    $('sesion-min').value = min;
    elegir('sesion-min-chips', min);
    avisar('Listo: ' + minutosTexto(min) + '. Completá cómo te fue y guardá.');
    $('sesion-conc').scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    const tema = temaElegido();
    if (!tema) { avisar('Primero elegí un tema.'); return; }
    try { await Datos.guardarEstado({ ...E.estado, crono: { inicio: Date.now(), tema } }); }
    catch { avisar('No se pudo iniciar. Revisá tu conexión.'); }
  }
}

async function guardarSesion(ev) {
  ev.preventDefault();
  const tema = temaElegido(), minutos = Math.round(Number($('sesion-min').value));
  if (!tema) { avisar('Elegí un tema.'); return; }
  if (!(minutos >= 1 && minutos <= 600)) { avisar('Poné cuántos minutos estudiaste (entre 1 y 600).'); return; }
  $('sesion-guardar').disabled = true;
  const ok = await agregarFila('estudio', {
    fecha: hoy(), tema, minutos,
    concentracion: Number(elegido('sesion-conc')) || null,
    nota: $('sesion-nota').value.trim(),
    creado: Date.now(),
  });
  $('sesion-guardar').disabled = false;
  if (ok) {
    $('sesion-min').value = ''; $('sesion-nota').value = '';
    elegir('sesion-conc', null); elegir('sesion-min-chips', null);
    avisar('Sesión guardada.');
  }
}

/* ---------- 9. Pantalla CIERRE ---------- */

// La charla vive en memoria mientras hacés el cierre; se guarda al final.
const charla = { turnos: [], ctl: null, resumen: '', rehacer: false };

function renderCierre() {
  const h = hoy(), c = E.cierres.find(x => x.fecha === h);
  const hecho = !!c && !charla.rehacer;
  $('cierre-hecho').hidden = !hecho;
  $('cierre-flujo').hidden = hecho;
  if (hecho) {
    $('hecho-resumen').textContent = c.resumen || 'Cierre guardado. Que descanses.';
    const prios = filasDe('prioridades', sumarDias(h, 1)).sort(porOrden);
    $('hecho-prios').replaceChildren(...(prios.length ? prios.map(p => el('li', { textContent: p.texto })) : [el('li', { textContent: 'Sin prioridades cargadas.' })]));
  }
  const ses = filasDe('estudio', h), prios = filasDe('prioridades', h);
  $('cierre-numeros').replaceChildren(
    numero(minutosTexto(suma(ses, 'minutos')), ses.length === 1 ? '1 sesión' : ses.length + ' sesiones'),
    numero(prios.filter(p => p.hecha).length + ' de ' + prios.length, 'prioridades'),
    numero(String(filasDe('capturas', h).length), 'capturas'));
  if (!charla.ctl) renderCharla(); // no tocar la charla mientras Claude escribe
}

function renderCharla() {
  $('chat').replaceChildren(...charla.turnos.map(t => el('div', { className: 'msg ' + (t.role === 'user' ? 'yo' : 'night'), textContent: t.content })));
}

function renderModoIA() {
  const hay = !!IA.sample;
  $('chat-enviar').hidden = !hay;
  $('proponer').hidden = !hay;
  $('chat-ayuda').textContent = hay
    ? 'Escribí o dictá cómo te fue. Night te responde y pueden charlar un rato.'
    : 'Escribí cómo te fue. Se guarda junto con tu cierre.';
}

function errorIA(e, idEstado) {
  $(idEstado).textContent = mensajeErrorIA(e);
  if (ERRORES_PERMANENTES.includes(e && e.code)) { IA.sample = null; renderModoIA(); }
}

// Todo lo que Night le cuenta a Claude sobre tu día.
function contextoDelDia() {
  const h = hoy(), manana = sumarDias(h, 1);
  const corto = (t, max) => String(t || '').replace(/\s+/g, ' ').slice(0, max || 200);
  const ses = filasDe('estudio', h), prios = filasDe('prioridades', h), caps = filasDe('capturas', h);
  const pendientes = E.capturas.filter(c => c.tipo === 'tarea' && !c.hecha);
  const sem = semanaDe(h), semManana = semanaDe(manana);
  const energia = elegido('c-energia'), animo = elegido('c-animo'), sueno = $('c-sueno').value;
  const anteriores = E.cierres.filter(c => c.fecha < h).sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 5);

  const L = ['DATOS DE HOY (' + fechaLarga(h) + ')'];
  if (sem) L.push('Plan: semana ' + sem.n + '. Foco: ' + sem.foco);
  for (const id of temasDe(h)) L.push('Tarea de estudio planificada para hoy: ' + PLAN_TEMAS[id].tema + (temaHecho(id) ? ' (la marcó como hecha)' : ' (todavía no la marcó como hecha)'));
  const atrasados = temasPendientes(h).filter(id => PLAN_TEMAS[id].fecha < h);
  if (atrasados.length) L.push('Temas del plan de días anteriores que quedaron pendientes (del más viejo al más nuevo): ' + atrasados.map(id => PLAN_TEMAS[id].tema).join('; '));
  L.push('Estudio de hoy: ' + (ses.length
    ? suma(ses, 'minutos') + ' minutos en ' + ses.length + (ses.length === 1 ? ' sesión. ' : ' sesiones. ') + ses.map(s => s.tema + ' ' + s.minutos + ' min' +
        (s.concentracion ? ', concentración ' + s.concentracion + '/5' : '') + (s.nota ? ', anotó: "' + corto(s.nota) + '"' : '')).join('; ')
    : 'no registró estudio'));
  L.push('Prioridades de hoy: ' + (prios.length ? prios.map(p => (p.hecha ? '[cumplida] ' : '[no cumplida] ') + corto(p.texto)).join('; ') : 'no tenía prioridades cargadas'));
  if (caps.length) L.push('Capturas de hoy: ' + caps.map(c => '(' + c.tipo + ') ' + corto(c.texto, 120)).join('; '));
  if (pendientes.length) L.push('Tareas pendientes: ' + pendientes.slice(0, 10).map(c => corto(c.texto, 100)).join('; '));
  L.push('Cómo está: energía ' + (energia ? energia + '/5' : 'sin dato') + ', ánimo ' + (animo ? animo + '/5' : 'sin dato') + (sueno !== '' ? ', durmió ' + sueno + ' h' : ''));
  for (const id of temasDe(manana)) L.push('Tarea de estudio planificada para mañana: ' + PLAN_TEMAS[id].tema);
  if (!temasDe(manana).length && semManana) L.push('Foco de estudio para mañana: ' + semManana.foco);
  if (anteriores.length) {
    L.push('', 'DÍAS ANTERIORES');
    for (const c of anteriores) {
      L.push('- ' + fechaLarga(c.fecha) + ': ' + suma(filasDe('estudio', c.fecha), 'minutos') + ' min de estudio, energía ' +
        (c.energia ?? 'sin dato') + '/5, ánimo ' + (c.animo ?? 'sin dato') + '/5' + (c.resumen ? '. ' + corto(c.resumen) : ''));
    }
  }
  return L.join('\n');
}

async function enviarCharla(ev) {
  ev.preventDefault();
  const texto = $('chat-texto').value.trim();
  if (!texto || !IA.sample || charla.ctl) return;
  charla.turnos.push({ role: 'user', content: texto });
  $('chat-texto').value = '';
  renderCharla();
  const burbuja = el('div', { className: 'msg night pensando', textContent: 'Pensando…' });
  $('chat').append(burbuja);
  charla.ctl = new AbortController();
  $('chat-enviar').disabled = true; $('chat-parar').hidden = false;
  $('chat-estado').textContent = 'Puede tardar unos segundos.';
  try {
    const respuesta = await responderCoach(contextoDelDia(), charla.turnos, {
      signal: charla.ctl.signal,
      onText: ({ text }) => { burbuja.classList.remove('pensando'); burbuja.textContent = text; },
    });
    charla.turnos.push({ role: 'assistant', content: respuesta });
    $('chat-estado').textContent = '';
  } catch (e) {
    if (e && e.text) charla.turnos.push({ role: 'assistant', content: e.text + ' […]' });
    else { charla.turnos.pop(); $('chat-texto').value = texto; } // te devolvemos el texto para reintentar
    errorIA(e, 'chat-estado');
  } finally {
    charla.ctl = null;
    $('chat-enviar').disabled = false; $('chat-parar').hidden = true;
    renderCharla();
  }
}

function textoCharla() {
  const lineas = charla.turnos.map(t => (t.role === 'user' ? 'Persona: ' : 'Night: ') + t.content);
  const borrador = $('chat-texto').value.trim();
  if (borrador) lineas.push('Persona: ' + borrador);
  return lineas.join('\n');
}

async function proponer() {
  if (!IA.sample) return;
  $('proponer').disabled = true;
  $('cierre-estado').textContent = 'Night está armando tu plan…';
  try {
    const { resumen, prioridades } = await proponerPrioridades(contextoDelDia(), textoCharla());
    prioridades.forEach((p, i) => { $('pm-' + i).value = p; });
    charla.resumen = resumen;
    $('cierre-estado').textContent = 'Revisalas y cambiá lo que quieras antes de guardar.';
  } catch (e) {
    errorIA(e, 'cierre-estado');
  } finally {
    $('proponer').disabled = false;
  }
}

async function guardarCierre() {
  const h = hoy(), manana = sumarDias(h, 1);
  const energia = Number(elegido('c-energia')) || null, animo = Number(elegido('c-animo')) || null;
  const sueno = $('c-sueno').value === '' ? null : Number($('c-sueno').value);
  const prios = [0, 1, 2].map(i => $('pm-' + i).value.trim()).filter(Boolean);
  if (!energia || !animo) { avisar('Contame tu energía y tu ánimo (paso 2).'); return; }
  if (!prios.length) { avisar('Escribí al menos una prioridad para mañana (paso 4).'); return; }

  const relato = [...charla.turnos.filter(t => t.role === 'user').map(t => t.content), $('chat-texto').value.trim()].filter(Boolean).join('\n\n');
  $('guardar-cierre').disabled = true;
  try {
    // Si estás rehaciendo el cierre, primero borramos las prioridades que había creado el anterior.
    const previo = E.cierres.find(c => c.fecha === h);
    for (const id of (previo && previo.prioridades_ids) || []) await Datos.borrar('prioridades', id).catch(() => {});
    const ids = [];
    for (const [i, texto] of prios.entries()) {
      const ref = await Datos.agregar('prioridades', { fecha: manana, texto, hecha: false, orden: i, origen: 'cierre', creado: Date.now() });
      ids.push(ref.id);
    }
    await Datos.guardar('cierres', h, {
      fecha: h, energia, animo, sueno_horas: sueno, relato,
      conversacion: charla.turnos.map(t => ({ rol: t.role === 'user' ? 'yo' : 'night', texto: t.content })),
      resumen: charla.resumen || '', prioridades_ids: ids, guardado: Date.now(),
    });
    Object.assign(charla, { turnos: [], resumen: '', rehacer: false });
    $('chat-texto').value = ''; $('cierre-estado').textContent = ''; $('chat-estado').textContent = '';
    for (const i of [0, 1, 2]) $('pm-' + i).value = '';
    avisar('Cierre guardado. Que descanses.');
    renderTodo();
  } catch {
    avisar('No se pudo guardar el cierre. Probá de nuevo.');
  } finally {
    $('guardar-cierre').disabled = false;
  }
}

function rehacerCierre() {
  const h = hoy(), c = E.cierres.find(x => x.fecha === h);
  if (!c) return;
  charla.rehacer = true;
  charla.turnos = (c.conversacion || []).map(t => ({ role: t.rol === 'yo' ? 'user' : 'assistant', content: t.texto }));
  charla.resumen = c.resumen || '';
  elegir('c-energia', c.energia); elegir('c-animo', c.animo);
  $('c-sueno').value = c.sueno_horas ?? '';
  filasDe('prioridades', sumarDias(h, 1)).sort(porOrden).slice(0, 3).forEach((p, i) => { $('pm-' + i).value = p.texto; });
  renderCierre();
  window.scrollTo(0, 0);
}

/* ---------- 10. Pantalla CEREBRO: tu progreso (antes era la pestaña Semana) ---------- */

function barra(etiqueta, fraccion, valor, esHoy) {
  const ancho = Math.round(Math.max(0, Math.min(1, fraccion)) * 100);
  return el('div', { className: 'barra' + (esHoy ? ' hoy' : '') },
    el('span', { className: 'lbl-b', textContent: etiqueta }),
    el('div', { className: 'pista' }, el('div', { className: 'relleno', style: 'width:' + ancho + '%' })),
    el('span', { className: 'v', textContent: valor }));
}

// Cuántos días seguidos hiciste el cierre (si hoy todavía no, cuenta desde ayer).
function racha() {
  const fechas = new Set(E.cierres.map(c => c.fecha));
  let d = hoy(), n = 0;
  if (!fechas.has(d)) d = sumarDias(d, -1);
  while (fechas.has(d)) { n++; d = sumarDias(d, -1); }
  return n;
}

function renderSemana() {
  const h = hoy();
  const dias = [...Array(7)].map((_, i) => sumarDias(h, i - 6));
  const minPorDia = dias.map(d => suma(filasDe('estudio', d), 'minutos'));
  const cierres7 = E.cierres.filter(c => c.fecha >= dias[0] && c.fecha <= h);
  const prom = campo => {
    const v = promedio(cierres7.map(c => c[campo]).filter(x => typeof x === 'number'));
    return v == null ? '—' : v.toFixed(1).replace('.', ',');
  };
  const n = racha();
  $('sem-numeros').replaceChildren(
    numero(minutosTexto(minPorDia.reduce((a, b) => a + b, 0)), 'de estudio en 7 días'),
    numero(n + (n === 1 ? ' día' : ' días'), 'seguidos con cierre'),
    numero(Object.keys(PLAN_TEMAS).filter(temaHecho).length + ' de ' + Object.keys(PLAN_TEMAS).length, 'temas del plan hechos'),
    numero(prom('energia') + ' / 5', 'energía promedio'),
    numero(prom('sueno_horas') + ' h', 'sueño promedio'));

  const max = Math.max(60, ...minPorDia);
  $('sem-barras').replaceChildren(...dias.map((d, i) => barra(diaCorto(d), minPorDia[i] / max, minutosTexto(minPorDia[i]), d === h)));

  // Minutos por tema: es un GROUP BY tema con SUM(minutos), hecho a mano.
  const porTema = {};
  for (const s of E.estudio) if (s.fecha >= dias[0] && s.fecha <= h) porTema[s.tema] = (porTema[s.tema] || 0) + (Number(s.minutos) || 0);
  const temas = Object.entries(porTema).sort((a, b) => b[1] - a[1]);
  const maxT = Math.max(1, ...temas.map(t => t[1]));
  $('sem-temas').replaceChildren(...(temas.length
    ? temas.map(([t, m]) => barra(t, m / maxT, minutosTexto(m)))
    : [el('p', { className: 'nota', textContent: 'Cuando registres sesiones de estudio, vas a ver acá en qué temas pusiste tu tiempo.' })]));

  const lista = [...E.cierres].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 14);
  $('sem-cierres').replaceChildren(...(lista.length
    ? lista.map(c => el('li', null, el('span', { className: 'txt' },
        el('b', { textContent: fechaLarga(c.fecha) }),
        el('span', { className: 'nota bloque', textContent: [c.resumen, c.energia ? 'energía ' + c.energia + '/5' : '', c.animo ? 'ánimo ' + c.animo + '/5' : ''].filter(Boolean).join(' · ') }))))
    : [vacio('Tu primer cierre va a aparecer acá.')]));
}

/* ---------- 10b. Pantalla CEREBRO: repaso, lo que te cuesta y documentos ---------- */
// Las tarjetas vienen del repositorio (cerebro.js), con su caja y su próxima fecha.
// Lo que contestás acá se guarda en la tabla "repasos" con sync: false, y Night lo suma encima del mazo.
// Cuando Claude pasa esas respuestas al mazo del repositorio (/repaso), las marca con sync: true,
// así no se cuentan dos veces.

const INTERVALOS = [1, 3, 7, 14, 30, 60, 120]; // días de espera según la caja (igual que repaso.py)
const MAZO = typeof CEREBRO === 'undefined' ? { tarjetas: [], apuntes: [] } : CEREBRO;
const Cer = { revelada: null }; // la tarjeta a la que ya le diste vuelta

// El estado de cada tarjeta: el del repositorio, más tus respuestas en Night que Claude todavía no pasó.
function estadoTarjetas() {
  const nuevas = E.repasos.filter(r => !r.sync).sort((a, b) => a.creado - b.creado);
  return MAZO.tarjetas.map(t0 => {
    const t = { ...t0, historial: [...(t0.historial || [])] };
    for (const r of nuevas) {
      if (r.tarjeta !== t.id) continue;
      let espera;
      if (r.resultado === 'bien') { t.caja = Math.min(t.caja + 1, INTERVALOS.length - 1); espera = INTERVALOS[t.caja]; }
      else if (r.resultado === 'duda') espera = Math.max(1, Math.floor(INTERVALOS[t.caja] / 2));
      else { t.caja = 0; espera = 1; }
      t.proxima = sumarDias(r.fecha, espera);
      t.historial.push({ fecha: r.fecha, resultado: r.resultado });
    }
    return despertar(t);
  });
}

// Una tarjeta con "plan" (el id del tema) es de un tema del plan: duerme hasta que marcás ese tema en Temas
// (no tiene sentido repasar lo que todavía no estudiaste). Si lo marcás tarde,
// la primera vez aparece al día siguiente de marcarlo, como cualquier tarjeta nueva.
function despertar(t) {
  if (!t.plan) return t;
  const fila = E.temas.find(x => x.id === t.plan && x.hecho);
  if (!fila) { t.dormida = true; return t; }
  if (!t.historial.length && fila.cambiado) {
    const primera = sumarDias(fechaISO(new Date(fila.cambiado)), 1);
    if (primera > t.proxima) t.proxima = primera;
  }
  return t;
}

async function responderTarjeta(id, resultado) {
  Cer.revelada = null;
  await agregarFila('repasos', { tarjeta: id, fecha: hoy(), resultado, creado: Date.now(), sync: false });
}

function renderCerebro() {
  const h = hoy(), todas = estadoTarjetas(), tarjetas = todas.filter(t => !t.dormida);
  const dormidas = todas.length - tarjetas.length;
  // Las que vencen hoy, en el mismo orden que /repaso: la más atrasada primero.
  const tocan = tarjetas.filter(t => t.proxima <= h)
    .sort((a, b) => a.proxima.localeCompare(b.proxima) || a.caja - b.caja || a.id.localeCompare(b.id));
  const hechasHoy = tarjetas.reduce((n, t) => n + t.historial.filter(x => x.fecha === h).length, 0);
  $('repaso-cuenta').textContent = (tocan.length ? (tocan.length === 1 ? 'Te toca 1 tarjeta' : 'Te tocan ' + tocan.length + ' tarjetas') : 'No te quedan tarjetas para hoy')
    + (hechasHoy ? ' · contestaste ' + hechasHoy + ' hoy' : '') + '.'
    + (dormidas ? ' Otras ' + dormidas + ' esperan a que marques su tema en Temas.' : '');

  const t = tocan[0];
  if (!t) {
    const prox = tarjetas.map(x => x.proxima).filter(f => f > h).sort()[0];
    $('repaso-tarjeta').replaceChildren(el('p', { textContent: !tarjetas.length
      ? 'Todavía no hay tarjetas. Se crean con Claude cuando terminás un tema (/repaso).'
      : prox ? 'La próxima vuelve el ' + fechaLarga(prox) + '.' : '' }));
  } else {
    const ver = Cer.revelada === t.id;
    const boton = (texto, resultado, sec) => el('button', { type: 'button', className: 'btn' + (sec ? ' sec' : ''), textContent: texto, onclick: () => responderTarjeta(t.id, resultado) });
    $('repaso-tarjeta').replaceChildren(
      el('p', { className: 'nota', textContent: t.tema + ' · caja ' + t.caja }),
      el('p', { className: 'pregunta', textContent: t.pregunta }),
      ver ? el('p', { className: 'respuesta', textContent: t.respuesta })
        : el('p', { className: 'nota', textContent: 'Primero contestala en voz alta o en un papel. Después mirá la respuesta.' }),
      ver ? el('div', { className: 'fila' }, boton('Bien', 'bien'), boton('Dudé', 'duda', true), boton('Mal', 'mal', true))
        : el('div', { className: 'fila' }, el('button', { type: 'button', className: 'btn', textContent: 'Ver respuesta', onclick: () => {
            Cer.revelada = t.id; renderCerebro(); $('repaso-tarjeta').querySelector('.btn').focus();
          } })));
  }

  // Lo que te cuesta: las tarjetas con más Mal o Dudé (es un GROUP BY tarjeta con COUNT, hecho a mano).
  const cuesta = tarjetas.map(x => ({ t: x, fallos: x.historial.filter(r => r.resultado !== 'bien').length }))
    .filter(x => x.fallos).sort((a, b) => b.fallos - a.fallos).slice(0, 6);
  $('cuesta').replaceChildren(...(cuesta.length
    ? cuesta.map(({ t: x, fallos }) => el('li', null, el('span', { className: 'txt' },
        el('b', { className: 'bloque', textContent: x.pregunta }),
        el('span', { className: 'nota bloque', textContent: x.tema + ' · ' + fallos + (fallos === 1 ? ' vez' : ' veces') + ' Mal o Dudé · caja ' + x.caja }))))
    : [vacio('Todavía no marcaste ninguna tarjeta como Mal o Dudé.')]));

  const porCaja = INTERVALOS.map((_, c) => tarjetas.filter(x => x.caja === c).length);
  const maxC = Math.max(1, ...porCaja);
  $('cajas').replaceChildren(...porCaja.map((n, c) => barra('Caja ' + c, n / maxC, String(n))));
}

// Un link a otro documento (como "../comun/README.md"): la ruta completa, si ese documento está en Cerebro.
function rutaDocumento(desde, link) {
  const partes = desde.split('/').slice(0, -1);
  for (const p of link.split('#')[0].split('/')) {
    if (p === '..') partes.pop(); else if (p && p !== '.') partes.push(p);
  }
  const ruta = partes.join('/');
  return MAZO.apuntes.some(a => a.ruta === ruta) ? ruta : null;
}

function irAlApunte(ruta) {
  if (location.hash === '#cerebro') return abrirDocumento(ruta);
  addEventListener('hashchange', () => abrirDocumento(ruta), { once: true });
  location.hash = '#cerebro';
}
function abrirDocumento(ruta) {
  const buscar = $('docs-buscar');
  if (buscar.value) { buscar.value = ''; buscar.oninput({ target: buscar }); }
  const d = [...$('docs-lista').children].find(x => x.dataset.ruta === ruta);
  if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); }
}

// Convierte el texto de un documento .md en elementos de la página (siempre como texto, nunca como HTML).
function mdANodos(md, ruta) {
  const enLinea = t => {
    const partes = [], re = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|<(https?:\/\/[^>\s]+)>|\*([^*\s](?:[^*]*[^*\s])?)\*/g;
    let desde = 0, m;
    while ((m = re.exec(t))) {
      if (m.index > desde) partes.push(t.slice(desde, m.index));
      if (m[1] != null) partes.push(el('b', { textContent: m[1] }));
      else if (m[2] != null) partes.push(el('code', { textContent: m[2] }));
      else if (m[6] != null) partes.push(el('i', { textContent: m[6] }));
      else if (m[5] != null) partes.push(el('a', { href: m[5], target: '_blank', rel: 'noopener', textContent: m[5] }));
      else if (/^https?:\/\//.test(m[4])) partes.push(el('a', { href: m[4], target: '_blank', rel: 'noopener', textContent: m[3].replace(/`/g, '') }));
      else {
        const otro = rutaDocumento(ruta, m[4]); // un link a otro documento lo abre acá mismo
        partes.push(otro ? el('a', { href: '#cerebro', onclick: ev => { ev.preventDefault(); abrirDocumento(otro); } }, ...enLinea(m[3])) : el('span', null, ...enLinea(m[3])));
      }
      desde = re.lastIndex;
    }
    if (desde < t.length) partes.push(t.slice(desde));
    return partes;
  };
  const especial = /^(#{1,6}\s|\s*```|\||>|\s*([-*]|\d+\.)\s)/;
  const L = md.split('\n'), nodos = [];
  for (let i = 0; i < L.length;) {
    const l = L[i];
    if (!l.trim() || /^\s*(-{3,}|\*{3,})\s*$/.test(l)) { i++; continue; }
    if (l.trimStart().startsWith('```')) {
      const b = [], sangria = l.length - l.trimStart().length; // un bloque de código dentro de una lista viene con sangría
      for (i++; i < L.length && !L[i].trimStart().startsWith('```'); i++) b.push(L[i].slice(Math.min(sangria, L[i].length - L[i].trimStart().length)));
      i++;
      nodos.push(el('pre', null, el('code', { textContent: b.join('\n') })));
      continue;
    }
    const h = l.match(/^(#{1,6})\s+(.*)/);
    if (h) { if (h[1].length > 1) nodos.push(el('h' + Math.min(h[1].length + 1, 6), null, ...enLinea(h[2]))); i++; continue; } // el título (#) ya está arriba
    if (l.startsWith('|')) {
      const filas = [];
      for (; i < L.length && L[i].startsWith('|'); i++) {
        if (!/^\|[\s:|-]+$/.test(L[i].trim())) filas.push(L[i].trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|')));
      }
      if (filas.length) {
        const tabla = tablaSimple(filas[0].map(c => c.replace(/\*\*|`/g, '')), filas.slice(1), enLinea);
        if (filas[0].length <= 2) tabla.firstChild.classList.remove('stack'); // con 2 columnas entra bien en el celular
        nodos.push(tabla);
      }
      continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
      const lista = el(/^\s*\d/.test(l) ? 'ol' : 'ul');
      for (; i < L.length; i++) {
        const m = L[i].match(/^\s*([-*]|\d+\.)\s+(.*)/);
        if (m) lista.append(el('li', null, ...enLinea(m[2])));
        else if (L[i].trim() && /^\s{2,}/.test(L[i]) && lista.lastChild) lista.lastChild.append(' ', ...enLinea(L[i].trim()));
        else break;
      }
      nodos.push(lista);
      continue;
    }
    if (l.startsWith('>')) {
      const b = [];
      for (; i < L.length && L[i].startsWith('>'); i++) b.push(L[i].replace(/^>\s?/, ''));
      nodos.push(el('p', { className: 'nota' }, ...enLinea(b.join(' '))));
      continue;
    }
    const p = [];
    for (; i < L.length && L[i].trim() && !especial.test(L[i]); i++) p.push(L[i].trim());
    if (!p.length) p.push(L[i++].trim()); // por las dudas: nunca quedarse en el mismo renglón
    nodos.push(el('p', null, ...enLinea(p.join(' '))));
  }
  return nodos;
}

// Tus documentos: se arman una sola vez; cada uno se dibuja recién cuando lo abrís.
function armarDocumentos() {
  const total = MAZO.apuntes.length + ' documentos de estudios/. Se actualizan cada vez que se republica Night.';
  const items = MAZO.apuntes.map(a => {
    const carpeta = a.ruta.split('/').slice(1, -1).join(' · ') || 'general';
    const d = seccion('doc:' + a.ruta, [el('b', { className: 'bloque', textContent: a.titulo }), el('span', { className: 'nota', textContent: carpeta })]);
    const cuerpo = el('div', { className: 'md' });
    d.append(cuerpo);
    const dibujar = () => { if (d.open && !cuerpo.firstChild) cuerpo.append(...mdANodos(a.texto, a.ruta)); };
    d.addEventListener('toggle', dibujar);
    dibujar();
    d.dataset.buscar = sinTildes(a.titulo + ' ' + a.texto);
    d.dataset.ruta = a.ruta;
    return d;
  });
  const cuenta = $('docs-cuenta');
  cuenta.textContent = total;
  cuenta.setAttribute('aria-live', 'polite');
  $('docs-buscar').oninput = ev => {
    const texto = ev.target.value.trim(), palabras = sinTildes(texto).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const d of items) { d.hidden = !palabras.every(p => d.dataset.buscar.includes(p)); if (!d.hidden) n++; }
    cuenta.textContent = !palabras.length ? total
      : n ? n + (n === 1 ? ' documento' : ' documentos') + ' con «' + texto + '».'
      : 'No encontré nada con «' + texto + '». Probá con otra palabra.';
  };
  $('docs-lista').replaceChildren(...items);
}

/* ---------- 11. Pantalla PLAN ---------- */

// La línea de tiempo: una semana por renglón, agrupadas por etapa.
// La semana actual viene abierta; las demás se abren al tocarlas.
// Solo depende de la fecha, así que se redibuja una vez por día (y no se cierra lo que abriste).
function renderPlan() {
  const h = hoy();
  if (renderPlan.dia === h) return;
  renderPlan.dia = h;
  const actual = semanaDe(h);
  const abierta = actual ? actual.n : (h < PLAN_SEMANAS[0].desde ? 1 : 0);
  const fechaCorta = x => aFecha(x).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' });
  const etapa = s => {
    const i = PLAN_ETAPAS.findIndex(e => e.desde === s.n);
    if (i < 0) return null;
    const hasta = (PLAN_ETAPAS[i + 1] ? PLAN_ETAPAS[i + 1].desde : PLAN_SEMANAS.length + 1) - 1;
    return el('li', { className: 'etapa', textContent: PLAN_ETAPAS[i].nombre + ' · ' + (hasta > s.n ? 'semanas ' + s.n + ' a ' + hasta : 'semana ' + s.n) });
  };
  $('plan-linea').replaceChildren(...PLAN_SEMANAS.flatMap(s => [etapa(s),
    el('li', { className: s.n === abierta ? 'actual' : (s.hasta < h ? 'pasada' : '') },
      el('details', { open: s.n === abierta },
        el('summary', null,
          el('b', { textContent: 'Semana ' + s.n + ' · ' + fechaCorta(s.desde) + ' – ' + fechaCorta(s.hasta) }),
          s.n === abierta && actual && el('span', { className: 'tipo', textContent: 'esta semana' }),
          el('span', { className: 'resumen', textContent: s.foco })),
        diasDeSemana(s)))]).filter(Boolean));
}

// Los días de una semana, con sus temas.
function diasDeSemana(s) {
  const dias = [...new Set(Object.values(PLAN_TEMAS).map(t => t.fecha))].filter(f => f >= s.desde && f <= s.hasta);
  return el('ul', { className: 'nota' }, ...dias.map(f => el('li', { textContent: diaCorto(f) + ': ' + temasDe(f).map(id => PLAN_TEMAS[id].tema).join(' · ') })));
}

// Pestaña Temas: cada tema del plan con un casillero.
// Lo que no marcaste de días anteriores queda arriba, en "Te quedó pendiente", hasta que lo hagas.
function renderTemas() {
  const h = hoy(), ids = Object.keys(PLAN_TEMAS), fecha = id => PLAN_TEMAS[id].fecha;
  const item = (id, detalle) => {
    const d = PLAN_TEMAS[id], hecho = temaHecho(id);
    return el('li', { className: hecho ? 'hecha' : '' }, casillero(hecho, () => marcarTema(id, !hecho), 'Marcar como hecho: ' + d.tema),
      el('span', { className: 'txt' },
        el('b', { className: 'bloque', textContent: d.tema }),
        el('span', { className: 'nota bloque', textContent: diaCorto(d.fecha) + (detalle ? ' · ' + d.hacer : '') })));
  };
  const lista = (titulo, ls, detalle) => ls.length ? [el('h3', { textContent: titulo }), el('ul', { className: 'lista' }, ...ls.map(id => item(id, detalle)))] : [];
  const atrasados = ids.filter(id => fecha(id) < h && !temaHecho(id));
  const proximos = ids.filter(id => fecha(id) > h && !temaHecho(id));
  const hechos = ids.filter(id => fecha(id) !== h && temaHecho(id));
  $('temas-cuenta').textContent = ids.filter(temaHecho).length + ' de ' + ids.length + ' temas hechos'
    + (atrasados.length ? ' · ' + atrasados.length + (atrasados.length === 1 ? ' atrasado' : ' atrasados') : '') + '.';
  $('temas').replaceChildren(...[
    ...lista(atrasados.length === 1 ? 'Te quedó pendiente' : 'Te quedaron pendientes', atrasados, true),
    ...lista('Hoy', temasDe(h), true),
    // Las dos semanas que siguen a la vista; el resto, plegado: son más de cien temas.
    ...lista('Lo que viene', proximos.filter(id => fecha(id) <= sumarDias(h, 14)), false),
    proximos.some(id => fecha(id) > sumarDias(h, 14)) && seccion('temas-despues', [el('h3', { textContent: 'Más adelante · ' + proximos.filter(id => fecha(id) > sumarDias(h, 14)).length })], el('ul', { className: 'lista' }, ...proximos.filter(id => fecha(id) > sumarDias(h, 14)).map(id => item(id, false)))),
    hechos.length > 0 && seccion('temas-hechos', [el('h3', { textContent: 'Hechos · ' + hechos.length })], el('ul', { className: 'lista' }, ...hechos.map(id => item(id, false)))),
  ].filter(Boolean));
}

/* ---------- 12. Pantalla CARRERAS ---------- */
// Los datos (fechas, materias, contactos) están en carreras.js.
// Lo que marcás como hecho se guarda en la tabla "carreras".
// La parte fija se dibuja solo cuando cambiás de carrera (o de día),
// para que no se cierren los desplegables cada vez que llega un dato.

const Car = { vista: 'laygd', plan: 'datos', dibujo: '', abiertas: new Set() };
try {
  Car.vista = localStorage.getItem('night-carrera') || 'laygd';
  Car.plan = localStorage.getItem('night-plan-undec') || 'datos';
} catch { /* sin localStorage: se usan los valores de arriba */ }
if (!['laygd', 'undec', 'comparar'].includes(Car.vista)) Car.vista = 'laygd';
function recordar(clave, valor) { try { localStorage.setItem(clave, valor); } catch { /* no pasa nada */ } }

// Cuántos días faltan para una fecha (negativo si ya pasó).
const diasHasta = iso => Math.round((aFecha(iso) - aFecha(hoy())) / 86400000);
const fechaTexto = (iso, anio) => aFecha(iso).toLocaleDateString('es-AR', anio ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long' });
function rangoTexto(f) {
  if (!f.hasta) return 'Desde el ' + fechaTexto(f.desde, true);
  if (f.hasta === f.desde) return fechaTexto(f.desde, true);
  const mismoMes = f.desde.slice(0, 7) === f.hasta.slice(0, 7);
  const inicio = mismoMes ? String(aFecha(f.desde).getDate()) : fechaTexto(f.desde, f.desde.slice(0, 4) !== f.hasta.slice(0, 4));
  return 'Del ' + inicio + ' al ' + fechaTexto(f.hasta, true);
}
function estadoFecha(f) {
  if (f.estado) return { texto: f.estado, clase: f.clase || 'ojo' };
  const ini = diasHasta(f.desde), fin = f.hasta ? diasHasta(f.hasta) : Infinity;
  if (fin < 0) return { texto: 'ya pasó', clase: 'pasado' };
  if (ini <= 0) return { texto: f.hasta === f.desde ? 'hoy' : (f.hasta ? 'en curso' : 'abierta'), clase: 'ahora' };
  return { texto: ini === 1 ? 'mañana' : 'faltan ' + ini + ' días', clase: 'pronto' };
}

function enlaceBoton(l) { return el('a', { className: 'btn sec', href: l.url, target: '_blank', rel: 'noopener', textContent: l.texto }); }
function chipsSueltos(id, etiqueta, opciones, actual, alElegir) {
  const cont = el('div', { className: 'chips', id });
  cont.setAttribute('role', 'radiogroup');
  cont.setAttribute('aria-label', etiqueta);
  for (const o of opciones) {
    const b = el('button', { type: 'button', textContent: o.texto, onclick: () => alElegir(o.valor) });
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(o.valor === actual));
    cont.append(b);
  }
  return cont;
}
// dibujar: cómo se arma el texto de cada celda (los apuntes traen links y negritas).
function tablaSimple(cabeza, filas, dibujar = t => [t]) {
  return el('div', { className: 'scroll' }, el('table', { className: 'stack' },
    el('thead', null, el('tr', null, ...cabeza.map(t => el('th', { textContent: t })))),
    el('tbody', null, ...filas.map(f => el('tr', null, ...f.map((t, i) => {
      const td = el('td', null, ...dibujar(t));
      td.dataset.l = cabeza[i] || ''; // en el celular, cada dato lleva el nombre de su columna
      return td;
    }))))));
}
const listaSimple = items => el('ul', { className: 'reglas' }, ...items.map(t => el('li', { textContent: t })));

// Una sección que se abre y se cierra. Recuerda cuáles abriste (aunque cambies de carrera),
// para que no se cierren cada vez que Night redibuja la pestaña.
function seccion(clave, cabeza, ...hijos) {
  const d = el('details', { className: 'seccion', open: Car.abiertas.has(clave) }, el('summary', null, ...cabeza), ...hijos);
  d.ontoggle = () => { if (d.open) Car.abiertas.add(clave); else Car.abiertas.delete(clave); };
  return d;
}

// La próxima fecha que todavía no pasó (o la que está en curso), con los días que faltan.
function proximaFecha(c) {
  const f = c.fechas.find(x => !x.estado && diasHasta(x.hasta || x.desde) >= 0);
  if (!f) return null;
  const enCurso = diasHasta(f.desde) <= 0, n = enCurso ? diasHasta(f.hasta || f.desde) : diasHasta(f.desde);
  return el('article', { className: 'card foco ancho prox' },
    el('div', null,
      el('p', { className: 'etiqueta', textContent: enCurso ? 'Ahora' : 'Próxima fecha' }),
      el('h2', { textContent: f.que }),
      el('p', { textContent: rangoTexto(f) }),
      f.nota && el('p', { className: 'nota', textContent: f.nota })),
    el('p', { className: 'cuenta' },
      el('b', { textContent: n === 0 ? 'Hoy' : String(n) }),
      el('span', { textContent: n === 0 ? (f.hasta && f.hasta !== f.desde ? 'es el último día' : 'es el día')
        : (n === 1 ? 'día' : 'días') + (enCurso ? ' para que termine' : ' para que empiece') })));
}

function itemFecha(f) {
  const est = estadoFecha(f);
  return el('li', { className: est.clase === 'pasado' ? 'pasada' : '' },
    el('span', { className: 'txt' },
      el('b', { className: 'bloque', textContent: rangoTexto(f) }),
      el('span', { className: 'bloque', textContent: f.que }),
      f.nota && el('span', { className: 'nota bloque', textContent: f.nota })),
    el('span', { className: 'tipo e-' + est.clase, textContent: est.texto }));
}

function itemMateria(m) {
  return el('li', null,
    el('div', { className: 'm-cab' },
      el('b', { textContent: (m.n ? m.n + '. ' : '') + m.nombre }),
      el('span', { className: 'tipo f-' + m.familia, textContent: FAMILIAS[m.familia] || '' })),
    m.cuando && el('span', { className: 'nota bloque', textContent: m.cuando }),
    el('span', { className: 'bloque', textContent: m.trata }),
    m.req && el('span', { className: 'nota bloque', textContent: 'Para cursarla: ' + m.req + '.' }));
}

function tarjetaMaterias(c) {
  const plan = c.planes.find(p => p.id === Car.plan) || c.planes[0];
  const total = plan.bloques.reduce((n, b) => n + b.materias.length, 0);
  const sec = seccion('materias', [el('h2', { textContent: 'Materias' }), el('span', { className: 'nota', textContent: 'El plan de estudios, año por año' })],
    c.planes.length > 1 && chipsSueltos('car-plan', 'Qué tecnicatura ver', c.planes.map(p => ({ texto: p.texto, valor: p.id })), plan.id, v => {
      Car.plan = v; recordar('night-plan-undec', v); renderCarreras();
      const b = document.querySelector('#car-plan [aria-checked="true"]');
      if (b) b.focus();
    }),
    el('p', { className: 'nota', textContent: total + ' materias. ' + plan.fuente }));
  plan.bloques.forEach((b, i) => sec.append(el('details', { className: 'anio', open: i === 0 },
    el('summary', { textContent: b.titulo + ' · ' + b.materias.length + (b.materias.length === 1 ? ' materia' : ' materias') }),
    el('ul', { className: 'materias' }, ...b.materias.map(itemMateria)))));
  return el('article', { className: 'card ancho' }, sec);
}

// Documentos: todos los links de los sitios de la carrera, con un buscador.
// Busca sin importar tildes ni mayúsculas, y con varias palabras a la vez.
const sinTildes = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function itemDocumento(d, g) {
  const li = el('li', null,
    el('div', { className: 'm-cab' },
      el('a', { href: d.url, target: '_blank', rel: 'noopener', textContent: d.texto }),
      el('span', { className: 'tipo', textContent: TIPOS[d.tipo] || '' })),
    d.fuente && d.fuente !== g.fuente && el('span', { className: 'tipo otra-fuente', textContent: FUENTES[d.fuente] }),
    d.nota && el('span', { className: 'nota bloque', textContent: d.nota }));
  li.dataset.buscar = sinTildes([d.texto, d.nota || '', TIPOS[d.tipo] || '', g.grupo].join(' '));
  return li;
}
function tarjetaDocumentos(docs) {
  const total = docs.reduce((n, g) => n + g.items.length, 0);
  const buscar = el('input', { type: 'search', id: 'car-buscar', placeholder: 'Buscar: examen, lógica, programa…', autocomplete: 'off' });
  buscar.setAttribute('aria-label', 'Buscar un documento');
  const cuenta = el('p', { className: 'nota', id: 'car-docs-cuenta', textContent: total + ' documentos en ' + docs.length + ' grupos.' });
  cuenta.setAttribute('aria-live', 'polite');
  const grupos = docs.map((g, i) => el('details', { className: 'anio', open: i === 0 },
    el('summary', { textContent: g.grupo + ' · ' + g.items.length }),
    el('p', { className: 'nota', textContent: FUENTES[g.fuente] + (g.nota ? '. ' + g.nota : '') }),
    el('ul', { className: 'materias docs' }, ...g.items.map(d => itemDocumento(d, g)))));
  buscar.oninput = () => {
    const texto = buscar.value.trim(), palabras = sinTildes(texto).split(/\s+/).filter(Boolean);
    let vistos = 0;
    grupos.forEach((d, i) => {
      let n = 0;
      for (const li of d.querySelectorAll('li')) {
        const sirve = palabras.every(p => li.dataset.buscar.includes(p));
        li.hidden = !sirve;
        if (sirve) n++;
      }
      const g = docs[i];
      d.querySelector('summary').textContent = g.grupo + ' · ' + (n < g.items.length ? n + ' de ' + g.items.length : n);
      d.hidden = n === 0;
      d.open = palabras.length ? n > 0 : i === 0;
      vistos += n;
    });
    cuenta.textContent = !palabras.length ? total + ' documentos en ' + docs.length + ' grupos.'
      : vistos ? vistos + (vistos === 1 ? ' documento' : ' documentos') + ' con «' + texto + '».'
      : 'No encontré nada con «' + texto + '». Probá con otra palabra.';
  };
  return el('article', { className: 'card ancho', id: 'car-docs' },
    seccion('docs', [el('h2', { textContent: 'Documentos' }), el('span', { className: 'nota', textContent: total + ' documentos, con buscador' })],
      el('p', { textContent: 'Todo lo que hay en los sitios de la carrera, en un solo lugar. Tocá un grupo para abrirlo o buscá por palabra.' }),
      el('p', { className: 'nota' }, 'Tus apuntes y las fichas de cada carrera están en ', el('a', { href: '#cerebro', textContent: 'Cerebro → Tus documentos' }), ', donde se leen sin salir de Night.'),
      buscar, cuenta, ...grupos));
}

function vistaCarrera(c) {
  const docs = DOCUMENTOS[Car.vista] || [];
  const nueva = el('input', { id: 'car-nueva', placeholder: 'Agregar algo tuyo para esta carrera', maxLength: 140 });
  nueva.setAttribute('aria-label', 'Nueva tarea para esta carrera');
  const i = c.ingreso;
  const abrirDocs = () => { const d = $('car-docs'); d.querySelector('details').open = true; d.scrollIntoView({ block: 'start' }); };
  return [
    proximaFecha(c),
    el('article', { className: 'card ancho' },
      el('p', { className: 'etiqueta', textContent: c.universidad }),
      el('h2', { textContent: c.nombre }),
      el('p', { textContent: c.resumen }),
      c.alerta && el('p', { className: 'alerta', textContent: c.alerta }),
      el('p', { className: 'nota', textContent: c.estado }),
      el('div', { className: 'fila' },
        docs.length > 0 && el('button', { type: 'button', className: 'btn', textContent: 'Documentos (' + docs.reduce((n, g) => n + g.items.length, 0) + ')', onclick: abrirDocs }),
        ...c.links.map(enlaceBoton))),
    el('article', { className: 'card' },
      el('h2', { textContent: 'Fechas' }),
      el('ul', { className: 'lista fechas' }, ...c.fechas.map(itemFecha))),
    el('article', { className: 'card' },
      el('h2', { textContent: 'Qué tenés que hacer' }),
      el('p', { className: 'nota', id: 'car-cuenta' }),
      el('ul', { className: 'lista', id: 'car-checks' }),
      el('form', { className: 'fila', onsubmit: agregarTareaCarrera }, nueva, el('button', { className: 'btn sec', textContent: 'Agregar' }))),
    // Las secciones largas, cerradas hasta que las abras.
    el('article', { className: 'card ancho' },
      seccion('ingreso', [el('span', { className: 'etiqueta bloque', textContent: i.etiqueta }), el('h2', { textContent: i.titulo })],
        ...i.parrafos.map(t => el('p', { textContent: t })),
        ...i.bloques.map(b => el('div', null, el('h3', { textContent: b.titulo }), listaSimple(b.items))),
        el('div', { className: 'fila' }, ...i.links.map(enlaceBoton)))),
    docs.length > 0 && tarjetaDocumentos(docs),
    tarjetaMaterias(c),
    el('article', { className: 'card ancho' },
      seccion('contacto', [el('h2', { textContent: 'Contacto' }), el('span', { className: 'nota', textContent: 'Mails de la facultad, para cada trámite' })],
        el('ul', { className: 'contactos' }, ...c.contacto.mails.map(m => el('li', null,
          el('span', { className: 'nota bloque', textContent: m.para }),
          el('a', { href: 'mailto:' + m.mail, textContent: m.mail })))),
        ...c.contacto.notas.map(t => el('p', { className: 'nota', textContent: t })))),
  ].filter(Boolean);
}

function vistaComparar() {
  const K = COMPARAR;
  return [
    el('article', { className: 'card' },
      el('h2', { textContent: 'Las tres carreras, en una frase' }),
      tablaSimple(['Carrera', 'Duración', 'En una frase'], K.carreras)),
    el('article', { className: 'card' },
      el('h2', { textContent: 'Las materias, por familia' }),
      tablaSimple(['Familia', 'LAyGD', 'Ciencia de Datos', 'Desarrollo Web'], K.familias)),
    el('article', { className: 'card' },
      el('h2', { textContent: 'Lo que se parece entre la LAyGD y Ciencia de Datos' }),
      tablaSimple(['LAyGD', 'Ciencia de Datos', 'Qué comparten'], K.parecidas),
      ...K.notasParecidas.map(t => el('p', { className: 'nota', textContent: t }))),
    el('article', { className: 'card' },
      el('h2', { textContent: 'Para tu meta: especialista en bases de datos' }),
      listaSimple(K.meta)),
    el('article', { className: 'card' },
      el('h2', { textContent: 'Horas por semana, en 1.er año' }),
      el('div', { className: 'numeros' }, ...K.horas.map(([v, e]) => numero(v, e))),
      el('p', { className: 'nota', textContent: K.notaHoras })),
  ];
}

// Lo único que cambia con tus datos: la lista de "Qué tenés que hacer".
function renderChecks() {
  const c = CARRERAS[Car.vista], ul = $('car-checks');
  if (!c || !ul) return;
  const fila = id => E.carreras.find(f => f.id === id);
  const items = c.pendientes.map(p => {
    const hecha = !!(fila(p.id) || {}).hecha;
    return { hecha, li: itemTarea(p.texto, hecha, () => marcarPendiente(p.id, !hecha)) };
  });
  for (const f of E.carreras.filter(x => x.propia && x.carrera === Car.vista).sort(porCreado)) {
    items.push({ hecha: !!f.hecha, li: itemTarea(f.texto, f.hecha, () => cambiar('carreras', f.id, { hecha: !f.hecha }), () => quitar('carreras', f.id), el('span', { className: 'tipo t-idea', textContent: 'tuya' })) });
  }
  ul.replaceChildren(...items.map(x => x.li));
  $('car-cuenta').textContent = items.filter(x => x.hecha).length + ' de ' + items.length + ' hechas';
}

function marcarPendiente(id, hecha) {
  Datos.guardar('carreras', id, { carrera: Car.vista, hecha, cambiado: Date.now() })
    .catch(() => avisar('No se pudo guardar. Revisá tu conexión.'));
}

async function agregarTareaCarrera(ev) {
  ev.preventDefault();
  const texto = $('car-nueva').value.trim();
  if (!texto) return;
  if (await agregarFila('carreras', { carrera: Car.vista, texto, hecha: false, propia: true, creado: Date.now() })) $('car-nueva').value = '';
}

function renderCarreras() {
  const clave = Car.vista + '|' + Car.plan + '|' + hoy();
  if (Car.dibujo !== clave) {
    Car.dibujo = clave;
    elegir('car-elegir', Car.vista);
    $('car-contenido').classList.toggle('dos', Car.vista !== 'comparar');
    $('car-contenido').replaceChildren(...(Car.vista === 'comparar' ? vistaComparar() : vistaCarrera(CARRERAS[Car.vista])));
  }
  renderChecks();
}

/* ---------- 13. Dibujar todo y navegar ---------- */

function renderTodo() {
  $('fecha-larga').textContent = fechaLarga(hoy());
  dibujarLuna(progresoDelDia());
  renderHoy(); renderEstudiar(); renderCierre(); renderSemana(); renderCerebro(); renderPlan(); renderTemas(); renderCarreras();
}

const VISTAS = ['hoy', 'estudiar', 'cierre', 'cerebro', 'plan', 'carreras'];
function mostrarVista() {
  const pedida = location.hash.slice(1).replace(/^semana$/, 'cerebro'), v = VISTAS.includes(pedida) ? pedida : 'hoy'; // #semana: el nombre viejo
  for (const n of VISTAS) $('v-' + n).hidden = n !== v;
  for (const a of $('tabs').children) {
    if (a.dataset.v === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
}

/* ---------- 14. Dictado por voz ---------- */

const Mic = { d: null, destino: null, boton: null, base: '' };
const unir = (a, b) => (a && b ? a.replace(/\s+$/, '') + ' ' + b.trim() : (a || '') + (b || ''));

async function prepararMic() {
  Mic.d = await usar('dictation');
  if (!Mic.d) return;
  for (const b of document.querySelectorAll('.mic')) { b.hidden = false; b.addEventListener('click', () => alternarMic(b)); }
  Mic.d.onPartial(({ text }) => { if (Mic.destino) Mic.destino.value = unir(Mic.base, text); });
  Mic.d.onFinal(({ text }) => { if (Mic.destino) { Mic.base = unir(Mic.base, text); Mic.destino.value = Mic.base; } });
  Mic.d.onState(({ state }) => {
    const escuchando = state === 'listening';
    if (Mic.boton) { Mic.boton.classList.toggle('on', escuchando); Mic.boton.setAttribute('aria-pressed', String(escuchando)); }
    if (!escuchando) { Mic.boton = null; Mic.destino = null; }
  });
}

function alternarMic(b) {
  if (Mic.boton) { Mic.d.stop().catch(() => {}); return; } // si ya está escuchando, lo frena
  Mic.boton = b; Mic.destino = $(b.dataset.para); Mic.base = Mic.destino.value;
  Mic.d.start().catch(e => {
    b.classList.remove('on'); Mic.boton = null; Mic.destino = null;
    if (e && e.code === 'not_granted') document.querySelectorAll('.mic').forEach(x => { x.hidden = true; });
    else if (!(e && e.code === 'dismissed')) avisar('No se pudo usar el micrófono.');
  });
}

/* ---------- 15. Arranque ---------- */

function suscribir() {
  const desde = sumarDias(hoy(), -60); // traemos los últimos 60 días (y lo que viene)
  let confirmado = false;
  const espera = setTimeout(() => { if (!confirmado) mostrarAviso('Todavía no pude traer tus datos. Si tarda mucho, revisá tu conexión.'); }, 10000);
  const listo = meta => { if (!meta.fromCache && !confirmado) { confirmado = true; clearTimeout(espera); ocultarAviso(); } };
  const error = e => {
    clearTimeout(espera);
    mostrarAviso(e && e.code === 'revoked' ? 'Night perdió la conexión con tus datos. Volvé a abrirla.' : 'No pude leer tus datos. Volvé a abrir Night en un rato.');
  };
  for (const t of ['capturas', 'estudio', 'prioridades', 'cierres']) {
    Datos.escuchar(t, desde, (filas, meta) => { E[t] = filas; listo(meta); renderTodo(); }, error);
  }
  Datos.escucharTodo('carreras', (filas, meta) => { E.carreras = filas; listo(meta); renderCarreras(); }, error);
  Datos.escucharTodo('temas', (filas, meta) => { E.temas = filas; listo(meta); renderTodo(); }, error);
  Datos.escucharTodo('repasos', (filas, meta) => { E.repasos = filas; listo(meta); renderCerebro(); }, error);
  Datos.escucharTodo('simulacros', (filas, meta) => { E.simulacros = filas; listo(meta); if (!Sim.leer()) renderSimulacro(); }, error);
  Datos.escucharTodo('sql', (filas, meta) => { E.sql = filas; listo(meta); listarEjercicios(); }, error);
  Datos.escucharEstado((datos, meta) => { E.estado = datos; listo(meta); renderCrono(); dibujarLuna(progresoDelDia()); }, error);
}

async function iniciar() {
  // Controles que no dependen de los datos.
  grupo('captura-tipo', [{ texto: 'Tarea', valor: 'tarea' }, { texto: 'Idea', valor: 'idea' }, { texto: 'Nota', valor: 'nota' }]);
  elegir('captura-tipo', 'nota');
  grupo('sesion-tema', TEMAS, t => { $('sesion-otro').hidden = t !== 'Otro'; if (t === 'Otro') $('sesion-otro').focus(); });
  grupo('sesion-min-chips', [15, 25, 45, 60, 90].map(m => ({ texto: m + ' min', valor: m })), m => { $('sesion-min').value = m; });
  for (const id of ['sesion-conc', 'c-energia', 'c-animo']) grupo(id, [1, 2, 3, 4, 5]);
  grupo('car-elegir', [{ texto: 'LAyGD', valor: 'laygd' }, { texto: 'UNdeC', valor: 'undec' }, { texto: 'Comparar', valor: 'comparar' }], v => {
    Car.vista = v; recordar('night-carrera', v); renderCarreras();
  });
  const [primero] = temasDe(hoy());
  if (primero) elegir('sesion-tema', PLAN_TEMAS[primero].area);
  armarDocumentos();
  prepararPractica();
  $('foco-estudiar').addEventListener('click', ev => mostrarModo(modoDelTema(ev.currentTarget.dataset.tema || '')));
  $('foco-hecho').addEventListener('click', ev => { const id = ev.currentTarget.dataset.tema; marcarTema(id, !temaHecho(id)); });
  // "Leer el apunte": va a Cerebro y abre el apunte del tema (después de que la pestaña vuelve arriba).
  $('foco-apunte').addEventListener('click', ev => irAlApunte(ev.currentTarget.dataset.ruta));

  // Qué hace cada botón.
  $('form-prioridad').addEventListener('submit', async ev => {
    ev.preventDefault();
    const texto = $('nueva-prioridad').value.trim();
    if (!texto) return;
    const orden = filasDe('prioridades', hoy()).length;
    if (await agregarFila('prioridades', { fecha: hoy(), texto, hecha: false, orden, origen: 'manual', creado: Date.now() })) $('nueva-prioridad').value = '';
  });
  $('form-captura').addEventListener('submit', async ev => {
    ev.preventDefault();
    const texto = $('captura-texto').value.trim();
    if (!texto) return;
    if (await agregarFila('capturas', { fecha: hoy(), texto, tipo: elegido('captura-tipo') || 'nota', hecha: false, creado: Date.now() })) {
      $('captura-texto').value = '';
      avisar('Guardado.');
    }
  });
  $('captura-texto').addEventListener('keydown', ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) $('form-captura').requestSubmit(); });
  $('copiar-prompt').addEventListener('click', () => {
    navigator.clipboard.writeText($('foco-prompt').textContent)
      .then(() => { $('copiar-estado').textContent = 'Copiado.'; })
      .catch(() => { $('copiar-estado').textContent = 'No pude copiar: seleccioná el texto y copialo a mano.'; });
  });
  $('sesion-min').addEventListener('input', () => elegir('sesion-min-chips', $('sesion-min').value));
  $('crono-btn').addEventListener('click', alternarCrono);
  $('form-sesion').addEventListener('submit', guardarSesion);
  $('form-chat').addEventListener('submit', enviarCharla);
  $('chat-parar').addEventListener('click', () => { if (charla.ctl) charla.ctl.abort(); });
  $('proponer').addEventListener('click', proponer);
  $('guardar-cierre').addEventListener('click', guardarCierre);
  $('rehacer').addEventListener('click', rehacerCierre);
  addEventListener('hashchange', () => { mostrarVista(); window.scrollTo(0, 0); });
  // Si dejás Night abierta y cambia el día, se actualiza al volver.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) renderTodo(); });

  mostrarVista();
  renderTodo();
  renderModoIA();

  // Conectar con tu cuenta de Claude.
  const [hayDatos] = await Promise.all([Datos.conectar(), IA.conectar(), prepararMic()]);
  renderModoIA();
  if (!hayDatos) {
    mostrarAviso('Night guarda tus datos en tu cuenta de Claude. Abrila desde claude.ai con tu sesión iniciada para empezar a usarla.');
    return;
  }
  suscribir();
}

iniciar();
