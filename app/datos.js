// ============================================================
// datos.js — GUARDAR y LEER tus datos
// ------------------------------------------------------------
// Night guarda todo en tu cuenta de Claude, en una parte privada que
// solo vos podés leer. Pensalo como una base de datos:
//
//   • una COLECCIÓN es como una TABLA      (ej: "estudio")
//   • un DOCUMENTO es como una FILA        (ej: una sesión de estudio)
//   • cada CAMPO es como una COLUMNA       (ej: "minutos")
//
// Las tablas de Night, por ahora:
//
//   capturas     fecha, texto, tipo (tarea | idea | nota), hecha, creado
//   estudio      fecha, tema, minutos, concentracion (1 a 5), nota, creado
//   prioridades  fecha (el día para el que es), texto, hecha, orden, origen, creado
//   cierres      fecha (es también su id: un cierre por día), energia, animo,
//                sueno_horas, relato, conversacion, resumen, prioridades_ids, guardado
//   carreras     lo que marcás en la pestaña Carreras: carrera (laygd | undec), hecha.
//                Las tareas que agregás vos llevan además texto, propia y creado
//   temas        lo que marcás en la pestaña Temas: fecha (el día del plan, que es
//                también su id), hecho, cambiado
//   repasos      lo que contestás en Cerebro: tarjeta, fecha, resultado (bien | duda | mal),
//                creado, sync (false hasta que Claude lo pasa al mazo del repositorio)
//
//   simulacros   cada simulacro entregado: fecha, simulacro (sim-1…), puntos, total, minutos,
//                respuestas, causas y criterios (listas guardadas como texto JSON), desarrollo, comentarios, creado
//   sql          ejercicios de SQL resueltos: consulta, intentos, fecha, creado (el id es ej-1, ej-2…)
//
// "creado", "cambiado" y "guardado" son la hora exacta en milisegundos desde 1970
// (así guardan el tiempo casi todas las computadoras).
// ============================================================

// Pide una "capacidad" a Claude: db (guardar), user (quién sos),
// sample (hablar con Claude) o dictation (dictar por voz).
// Si la página no está abierta dentro de Claude, devuelve null.
function usar(nombre) {
  return window.claude ? window.claude.use(nombre).catch(() => null) : Promise.resolve(null);
}

const Datos = {
  raiz: null,      // el documento bajo el que viven tus tablas
  estadoDoc: null, // un documento suelto para cosas como el cronómetro

  // Se conecta a tu almacenamiento privado. Devuelve true si salió bien.
  async conectar() {
    const [db, user] = await Promise.all([usar('db'), usar('user')]);
    if (!db || !user) return false;
    const uid = await user.id().catch(() => null);
    if (!uid) return false;
    // "data/users/<tu id>" es privado: ni el dueño de la página puede leerlo.
    this.raiz = db.doc('data/users/' + uid + '/night');
    this.estadoDoc = db.doc('data/users/' + uid + '/estado');
    return true;
  },

  tabla(nombre) { return this.raiz.collection(nombre); },

  // Escucha una tabla: cada vez que algo cambia, llama a alCambiar con
  // todas las filas cuya fecha sea igual o posterior a "desde".
  // Es parecido a:  SELECT * FROM tabla WHERE fecha >= desde
  escuchar(nombre, desde, alCambiar, alError) {
    return this.tabla(nombre).where('fecha', '>=', desde).onSnapshot(
      snap => alCambiar(snap.docs.map(d => ({ id: d.id, ...d.data() })), snap.metadata),
      alError
    );
  },

  // Escucha una tabla entera, sin filtrar por fecha (como SELECT * FROM tabla).
  escucharTodo(nombre, alCambiar, alError) {
    return this.tabla(nombre).onSnapshot(
      snap => alCambiar(snap.docs.map(d => ({ id: d.id, ...d.data() })), snap.metadata),
      alError
    );
  },

  escucharEstado(alCambiar, alError) {
    return this.estadoDoc.onSnapshot(
      snap => alCambiar(snap.exists ? snap.data() : {}, snap.metadata),
      alError
    );
  },

  // INSERT: agrega una fila nueva (el id lo inventa la base).
  agregar(nombre, fila) { return this.tabla(nombre).add(fila); },
  // UPDATE: cambia algunos campos de una fila que ya existe.
  actualizar(nombre, id, cambios) { return enCola(nombre + '/' + id, () => this.tabla(nombre).doc(id).update(cambios)); },
  // Guarda una fila completa con un id elegido por nosotros (si existía, la reemplaza).
  guardar(nombre, id, fila) { return enCola(nombre + '/' + id, () => this.tabla(nombre).doc(id).set(fila)); },
  // DELETE: borra una fila.
  borrar(nombre, id) { return enCola(nombre + '/' + id, () => this.tabla(nombre).doc(id).delete()); },
  guardarEstado(datos) { return enCola('estado', () => this.estadoDoc.set(datos)); },
};

// Regla de esta base: una escritura a la vez por documento.
// Esta "cola" hace que cada escritura espere a que termine la anterior
// sobre el mismo documento (por ejemplo, si tocás un casillero muy rápido).
const colas = new Map();
function enCola(clave, tarea) {
  const anterior = colas.get(clave) || Promise.resolve();
  const esta = anterior.catch(() => {}).then(tarea);
  colas.set(clave, esta);
  esta.catch(() => {}).then(() => { if (colas.get(clave) === esta) colas.delete(clave); });
  return esta;
}
