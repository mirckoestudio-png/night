// cerebro.js (generador) — arma app/cerebro.js con lo que Night necesita del repositorio:
//   - las tarjetas de repaso (estudios/repaso/tarjetas.json), con su caja y su próxima fecha;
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
  '};',
  '',
].join('\n');
fs.writeFileSync(path.join(raiz, 'app/cerebro.js'), salida);
console.log('app/cerebro.js: ' + tarjetas.length + ' tarjetas y ' + apuntes.length + ' documentos.');
