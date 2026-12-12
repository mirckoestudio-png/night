// ============================================================
// ia.js — las conversaciones con Claude
// ------------------------------------------------------------
// Claude no recuerda nada entre una llamada y otra. Por eso, cada vez
// que le hablamos le mandamos TODO lo que necesita saber: quién sos,
// qué hiciste hoy y cómo tiene que responder. Ese texto se llama
// "prompt", y escribir buenos prompts es una habilidad en sí misma.
// Leé los de abajo: son la parte más importante de este archivo.
// ============================================================

const IA = {
  sample: null, // la función para hablar con Claude, o null si no está disponible
  async conectar() { this.sample = await usar('sample'); return !!this.sample; },
};

const QUIEN_SOS =
  'La persona que usa esta app se prepara para estudiar en 2027 la Licenciatura en Análisis y Gestión de Datos ' +
  '(Universidad Nacional de San Luis, a distancia). También hizo la preinscripción en dos tecnicaturas a distancia de la ' +
  'Universidad Nacional de Chilecito (Ciencia de Datos y Desarrollo Web), cuyo curso de ingreso es del 1 al 26 de febrero ' +
  '(falta confirmar si es virtual). Del 10 de febrero al 15 de marzo de 2027 cursa ' +
  'el ingreso virtual de la licenciatura, que es obligatorio y eliminatorio: matemática (funciones, ecuaciones, ' +
  'proporcionalidad y sistemas) con Excel y GeoGebra. Las clases empiezan el 22 de marzo. ' +
  'Arranca desde cero en programación y quiere que 2027 sea su año más productivo y llegar a especialista en bases de datos.';

const REGLAS_COACH = `Sos Night, su coach personal. Esto es el cierre del día: te cuenta cómo le fue.

Cómo respondés:
- En español rioplatense (vos). Cálido pero directo, como un buen entrenador. Nada de frases motivacionales vacías.
- Máximo 120 palabras. Sin títulos ni listas largas.
- Mencioná algo concreto de sus datos de hoy o de lo que te contó.
- Si ves un patrón en los días anteriores, nombralo con tacto.
- Terminá con UNA pregunta corta o UNA sugerencia concreta para mañana.
- No inventes datos: usá solo lo que está abajo.
- Si notás que está mal de verdad (más allá del cansancio normal), respondé con cuidado y sugerile hablar con alguien de confianza o con un profesional.`;

// La charla del cierre. "turnos" es la conversación hasta ahora:
// [{ role: 'user', content: '...' }, { role: 'assistant', content: '...' }, ...]
async function responderCoach(contexto, turnos, opciones) {
  const entrada = [{ role: 'user', content: QUIEN_SOS + '\n\n' + REGLAS_COACH + '\n\n' + contexto }, ...turnos];
  const r = await IA.sample(entrada, { modelTier: 'default', cache: false, onText: opciones.onText, signal: opciones.signal });
  return r.text;
}

// Le pide a Claude un resumen del día y 3 prioridades para mañana, en JSON
// (un formato de datos que la app puede leer sin ambigüedad).
async function proponerPrioridades(contexto, charla) {
  const prompt = QUIEN_SOS + `

Con los datos y la charla de abajo, proponé el plan de MAÑANA.
Respondé SOLO con un objeto JSON con esta forma:
{"resumen": "una frase de hasta 20 palabras que resuma el día de hoy", "prioridades": ["...", "...", "..."]}

Reglas para las prioridades:
- Exactamente 3, de hasta 12 palabras cada una, empezando con un verbo.
- Concretas y chicas: que se puedan cumplir en un día normal.
- Si hay una tarea de estudio planificada para mañana, una de las tres tiene que ser esa.
- Si hay temas del plan pendientes de días anteriores, una de las tres tiene que ser el más viejo, porque los temas se apoyan unos en otros.
- Tené en cuenta las tareas pendientes, lo que no se cumplió hoy y su energía.
- En español rioplatense.

` + contexto + `

CHARLA DEL CIERRE:
` + (charla || '(no hubo charla)');

  const r = await IA.sample.json(prompt, { modelTier: 'quick', cache: false });
  // Nunca confíes ciegamente en datos que vienen de afuera: los revisamos.
  const prioridades = Array.isArray(r && r.prioridades) ? r.prioridades.map(String).filter(Boolean).slice(0, 3) : [];
  const resumen = r && typeof r.resumen === 'string' ? r.resumen : '';
  return { resumen, prioridades };
}

// Errores que significan "Claude no está disponible en esta página".
const ERRORES_PERMANENTES = ['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'];

// Traduce un error de Claude a algo que se entienda.
function mensajeErrorIA(e) {
  const code = e && e.code;
  if (ERRORES_PERMANENTES.includes(code)) return 'Night no tiene permiso para hablar con Claude. Podés hacer el cierre igual: escribí tu día y tus prioridades a mano.';
  if (code === 'rate_limited') return 'Llegaste al límite de uso de Claude por ahora. Probá más tarde o completá el cierre a mano.';
  if (code === 'session_expired') return 'Tu sesión de Claude venció. Volvé a iniciar sesión y probá de nuevo.';
  if (code === 'refused') return 'Claude no pudo responder a eso. Probá contarlo de otra forma.';
  if (code === 'invalid_json') return 'La propuesta llegó con un formato raro. Tocá el botón otra vez.';
  if (code === 'cancelled') return '';
  return 'No se pudo conectar con Claude. Probá de nuevo en un rato.';
}
