// mapa.js — arma docs/mapa-del-codigo.md: qué hay en cada archivo de app/ y en qué línea.
// Sirve para que Claude abra solo la parte que necesita, sin leer archivos enteros
// (leer menos = gastar menos uso). Lo corre el guardián .githooks/pre-commit cada vez
// que cambia algo en app/, así el mapa nunca queda viejo.
// Uso: node .claude/hooks/mapa.js > docs/mapa-del-codigo.md
const fs = require('fs');
const path = require('path');

const raiz = path.resolve(__dirname, '..', '..');
const carpeta = path.join(raiz, 'app');
const salida = [
  '# Mapa del código de Night',
  '',
  '> Se genera solo con `node .claude/hooks/mapa.js` (lo corre el guardián antes de cada commit que toca `app/`). No lo edites a mano.',
  '',
  'Para qué sirve: antes de cambiar algo, mirá acá en qué archivo y en qué líneas está, y abrí solo esa parte.',
  'Los números son líneas. "L82 agregarFila" quiere decir que la función `agregarFila` empieza en la línea 82.',
  '',
];

const SECCION_JS = /^\/\*\s*-{3,}\s*(.+?)\s*-{3,}\s*\*\/\s*$/;
const SECCION_CSS = /^\/\*\s*-{3,}\s*(.+?)\s*-{3,}\s*\*\/\s*$|^\/\*\s*([^*].{2,60}?)\s*\*\/\s*$/;
const FUNCION = /^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)|^const\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>/;
const DATO = /^const\s+([A-Z][A-Z0-9_]*)\s*=/;

function js(nombre, lineas) {
  const partes = [];
  let actual = { titulo: '(inicio)', desde: 1, cosas: [] };
  lineas.forEach((l, i) => {
    const s = l.match(SECCION_JS);
    if (s) { partes.push(actual); actual = { titulo: s[1], desde: i + 1, cosas: [] }; return; }
    const f = l.match(FUNCION) || l.match(DATO);
    if (f) actual.cosas.push(`L${i + 1} ${f[1] || f[2]}`);
  });
  partes.push(actual);
  for (const p of partes) {
    if (!p.cosas.length && p.titulo === '(inicio)') continue;
    salida.push(`- **${p.titulo}** (desde L${p.desde})` + (p.cosas.length ? ': ' + p.cosas.join(', ') : ''));
  }
}

function css(lineas) {
  lineas.forEach((l, i) => {
    const s = l.match(SECCION_CSS);
    if (s) salida.push(`- L${i + 1} ${(s[1] || s[2]).replace(/:$/, '')}`);
  });
}

function html(lineas) {
  lineas.forEach((l, i) => {
    const s = l.trim().match(/^<(section|nav|header|main|dialog)\b([^>]*)>/);
    if (!s) return;
    const id = s[2].match(/\bid="([^"]+)"/);
    salida.push(`- L${i + 1} <${s[1]}>` + (id ? ` #${id[1]}` : ''));
  });
}

for (const nombre of fs.readdirSync(carpeta).sort()) {
  if (nombre === 'lib') continue; // programas de otros (SQLite): no se tocan
  const texto = fs.readFileSync(path.join(carpeta, nombre), 'utf8');
  const lineas = texto.split('\n');
  const total = lineas.length - (texto.endsWith('\n') ? 1 : 0);
  salida.push(`## app/${nombre} (${total} líneas)`, '');
  if (nombre.endsWith('.js')) js(nombre, lineas);
  else if (nombre.endsWith('.css')) css(lineas);
  else if (nombre.endsWith('.html')) html(lineas);
  salida.push('');
}

process.stdout.write(salida.join('\n'));
