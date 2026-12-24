// ============================================================
// portada.js — avisarle a «2027» qué toca hoy
// ------------------------------------------------------------
// Night puede abrirse dentro de la app 2027. Este archivo le manda un
// resumen del día (tema, pendientes y progreso) cada vez que algo cambia.
// También refresca Night cuando cambia el día, aunque quede abierta.
// Si Night se abre sola, solo hace esto último.
// ============================================================
(() => {
  let dia = hoy();
  function revisarDia() {
    if (hoy() === dia) return;
    dia = hoy();
    renderTodo();
  }
  setInterval(revisarDia, 15000);

  async function portada() {
    const embed = await usar('embed');
    if (!embed || !embed.emit) return;
    while (!Datos.raiz) await new Promise(r => setTimeout(r, 200)); // hasta que Night se conecta a tus datos

    // No avisar nada hasta que la cuenta confirme cada tabla: antes daría números falsos.
    const TABLAS = ['temas', 'prioridades', 'estudio', 'cierres', 'repasos'], confirmadas = new Set();
    for (const t of TABLAS) {
      const listo = (filas, meta) => { if (!meta.fromCache) confirmadas.add(t); };
      if (t === 'temas' || t === 'repasos') Datos.escucharTodo(t, listo, () => {});
      else Datos.escuchar(t, sumarDias(hoy(), -60), listo, () => {});
    }

    function resumen() {
      if (confirmadas.size < TABLAS.length) return null;
      const h = hoy(), deHoy = temasDe(h), hechos = deHoy.filter(temaHecho).length, sem = semanaDe(h), antes = h < PLAN_SEMANAS[0].desde;
      const atrasados = antes ? 0 : temasPendientes(h).filter(id => PLAN_TEMAS[id].fecha < h).length;
      const prios = filasDe('prioridades', h), hechas = prios.filter(p => p.hecha).length;
      const tarjetas = estadoTarjetas().filter(t => !t.dormida && t.proxima <= h).length;
      const cierre = E.cierres.some(c => c.fecha === h), p = progresoDelDia();
      return {
        fecha: h,
        titulo: deHoy.length ? deHoy.map(id => PLAN_TEMAS[id].tema).join(' · ') : sem ? sem.foco : antes ? 'Tu plan empieza el ' + fechaLarga(PLAN_SEMANAS[0].desde) : 'Terminaste el plan de preparación',
        detalle: [
          deHoy.length > 0 && (deHoy.length > 1 ? hechos + ' de ' + deHoy.length + ' temas hechos' : hechos && 'Tema de hoy hecho'),
          atrasados && (atrasados === 1 ? '1 tema atrasado' : atrasados + ' temas atrasados'),
          prios.length && hechas + ' de ' + prios.length + ' prioridades',
          tarjetas && (tarjetas === 1 ? '1 tarjeta' : tarjetas + ' tarjetas') + ' para repasar',
        ].filter(Boolean).join(' · '),
        ahora: !cierre && new Date().getHours() >= 19 ? 'Falta el cierre del día' : '',
        progreso: p, cuenta: Math.round(p * 100) + ' % del día',
        // Para la agenda del día de 2027. Estudiado = todos los temas de hoy marcados, o los 180 minutos completos.
        estudiado: (deHoy.length > 0 && hechos === deHoy.length) || suma(filasDe('estudio', h), 'minutos') >= 180,
        cierre, prioridades: prios.length - hechas,
      };
    }
    /** Manda un aviso cuando algo cambia, y uno cada 15 s aunque no cambie. */
    let ultimo = '', vuelta = 0;
    function enviar(siempre) {
      let r = null;
      try { r = resumen(); } catch (e) { return; }
      const t = JSON.stringify(r);
      if (!r || (!siempre && t === ultimo)) return;
      ultimo = t;
      Promise.resolve(embed.emit(r)).catch(() => { ultimo = ''; });
    }
    setInterval(() => enviar(++vuelta % 15 === 0), 1000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) enviar(true); });
  }
  portada();
})();
