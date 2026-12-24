// agenda.js — arma la "agenda de hoy" que Claude lee al empezar cada sesión.
// Lo llama inicio.sh. Lee app/plan.js (solo datos) y estudios/repaso/tarjetas.json.
// Si algo falla, no dice nada: nunca tiene que frenar una sesión.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.resolve(__dirname, '..', '..');
// Argentina no tiene horario de verano: siempre es UTC-3.
const hoy = process.argv[2] || new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);

const lineas = [`Agenda de Night para hoy, ${hoy} (hora de Argentina):`];

try {
  const codigo = fs.readFileSync(path.join(raiz, 'app', 'plan.js'), 'utf8');
  const { PLAN_SEMANAS, PLAN_TEMAS, temasDe } = vm.runInNewContext(codigo + '\n;({ PLAN_SEMANAS, PLAN_TEMAS, temasDe })', {});
  const sem = PLAN_SEMANAS.find(s => s.desde <= hoy && hoy <= s.hasta);
  if (sem) lineas.push(`- Semana ${sem.n} de ${PLAN_SEMANAS.length}: ${sem.foco}.`);
  else if (hoy < PLAN_SEMANAS[0].desde) lineas.push(`- El plan empieza el ${PLAN_SEMANAS[0].desde}.`);
  else lineas.push('- El plan de preparación ya terminó.');
  for (const id of temasDe(hoy)) {
    const dia = PLAN_TEMAS[id];
    lineas.push(`- Tema de hoy (${id}): ${dia.tema}.`);
    lineas.push(`- Qué hacer: ${dia.hacer}`);
    if (dia.extra) lineas.push(`- Además: ${dia.extra}`);
  }
} catch (e) { /* sin plan no hay agenda */ }

try {
  const mazo = JSON.parse(fs.readFileSync(path.join(raiz, 'estudios', 'repaso', 'tarjetas.json'), 'utf8'));
  const n = mazo.tarjetas.filter(t => t.proxima <= hoy).length;
  lineas.push(`- Repaso espaciado: ${n} tarjeta(s) para hoy, de ${mazo.tarjetas.length} en el mazo (habilidad /repaso).`);
} catch (e) { /* sin mazo todavía */ }

try {
  // La nota que deja cada sesión de construcción para la siguiente (máximo 12 líneas).
  const nota = fs.readFileSync(path.join(raiz, 'docs', 'proximo-paso.md'), 'utf8')
    .split('\n').filter(l => l.startsWith('- ')).slice(0, 12);
  if (nota.length) lineas.push('Próximo paso de construcción (docs/proximo-paso.md):', ...nota.map(l => '  ' + l));
} catch (e) { /* sin nota */ }

lineas.push('Si la persona pregunta qué le toca, usá esto. Si viene a otra cosa, no la interrumpas con la agenda.');
if (lineas.length > 2) console.log(lineas.join('\n'));
