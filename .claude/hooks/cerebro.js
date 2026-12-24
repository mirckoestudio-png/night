// cerebro.js (generador) — arma app/cerebro.js con lo que Night necesita del repositorio:
//   - las tarjetas de repaso (estudios/repaso/tarjetas.json), con su caja y su próxima fecha;
//   - la base de práctica de SQL y sus ejercicios (estudios/sql/);
//   - los documentos de estudio (.md de estudios/, menos los registro.md).
// Lo corre el guardián (.githooks/pre-commit) cuando cambia algo de estudios/.
// A mano: node .claude/hooks/cerebro.js
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..', '..');

const tarjetas = JSON.parse(fs.readFileSync(path.join(raiz, 'estudios/repaso/tarjetas.json'), 'utf8')).tarjetas;

const apuntes = [];
(function recorrer(dir) {
  for (const nombre of fs.readdirSync(dir).sort()) {
    const ruta = path.join(dir, nombre);
    if (fs.statSync(ruta).isDirectory()) recorrer(ruta);
    else if (nombre.endsWith('.md') && nombre !== 'registro.md') {
      const texto = fs.readFileSync(ruta, 'utf8');
      const titulo = (texto.match(/^#\s+(.+)$/m) || [])[1] || nombre;
      apuntes.push({ ruta: path.relative(raiz, ruta).split(path.sep).join('/'), titulo: titulo.trim(), texto });
    }
  }
})(path.join(raiz, 'estudios'));

// Los ejercicios de SQL: cada enunciado se junta con su pista y su solución por el número.
const md = fs.readFileSync(path.join(raiz, 'estudios/sql/ejercicios.md'), 'utf8');
const corte = t => md.indexOf('\n## ' + t);
const numerados = t => new Map([...t.matchAll(/^(\d+)\. (.+)$/gm)].map(m => [Number(m[1]), m[2]]));
const pistas = numerados(md.slice(corte('Pistas'), corte('Soluciones'))), soluciones = numerados(md.slice(corte('Soluciones')));
const ejercicios = md.slice(corte('Nivel 1'), corte('Pistas')).split(/^## /m).slice(1).flatMap(bloque => {
  const nivel = bloque.split('\n')[0].replace(/\s*\(.*/, '');
  return [...numerados(bloque)].map(([n, texto]) => {
    const [, solucion, nota] = soluciones.get(n).match(/^`([^`]+)`\s*(.*)$/);
    return { n, nivel, texto, pista: pistas.get(n), solucion, nota };
  });
});
if (!ejercicios.length || ejercicios.some(e => !e.pista)) throw new Error('Falta una pista en estudios/sql/ejercicios.md');
const datosSQL = fs.readFileSync(path.join(raiz, 'estudios/sql/datos.sql'), 'utf8');

// JSON es JavaScript válido, salvo dos caracteres raros que hay que escapar.
const js = x => JSON.stringify(x).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const salida = [
  '// cerebro.js — lo que Night sabe del repositorio: tus tarjetas de repaso y tus documentos de estudio.',
  '// Se genera solo con node .claude/hooks/cerebro.js (lo corre el guardián antes de cada commit). No lo edites a mano.',
  'const CEREBRO = {',
  '  tarjetas: [',
  ...tarjetas.map(t => '    ' + js(t) + ','),
  '  ],',
  '  apuntes: [',
  ...apuntes.map(a => '    ' + js(a) + ','),
  '  ],',
  '  sql: ' + js({ datos: datosSQL, ejercicios }) + ',',
  '};',
  '',
].join('\n');
fs.writeFileSync(path.join(raiz, 'app/cerebro.js'), salida);
console.log('app/cerebro.js: ' + tarjetas.length + ' tarjetas y ' + apuntes.length + ' documentos.');
