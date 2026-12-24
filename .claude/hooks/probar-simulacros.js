// probar-simulacros.js — vuelve a hacer las cuentas de app/simulacros.js por otro camino y compara.
// Uso: node .claude/hooks/probar-simulacros.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const leer = f => fs.readFileSync(path.join(__dirname, '..', '..', 'app', f), 'utf8');
const { SIMULACROS, SIM_TEMAS } = vm.runInNewContext(leer('plan.js') + leer('simulacros.js') + ';({ SIMULACROS, SIM_TEMAS })', {});
const q = (s, n) => SIMULACROS[s - 1].preguntas[n - 1];
const busca = f => { for (let x = -1000; x <= 20000; x += 0.5) if (f(x)) return x; }; // prueba valores hasta que uno cumple
const maximo = f => { let m = -1e9, en; for (let x = -100; x <= 100; x += 0.5) if (f(x) > m) { m = f(x); en = x; } return [en, m]; };

for (const s of SIMULACROS) {
  assert.equal(s.preguntas.length, 15);
  s.preguntas.forEach((p, i) => {
    assert(SIM_TEMAS[p.tema] && SIM_TEMAS[p.tema][1], s.id + ' ' + (i + 1) + ': tema');
    assert.equal(['op', 'vf', 'num', 'huecos'].filter(k => p[k] !== undefined).length, 1);
    for (const h of p.op ? [p] : p.huecos || []) assert(h.op[h.ok] !== undefined && new Set(h.op).size === h.op.length);
  });
  assert.equal(new Set(s.preguntas.map(p => p.tema)).size, 10); // los diez temas del cuadernillo
}
const num = { 1: { 4: 1500 + 12 * 800, 8: busca(p => 100 - 2 * p === 3 * p), 12: busca(x => 5 * x - 3 === 2 * x + 12), 13: busca(h => 4 * h === 48), 15: busca(x => x - (10 - x) === 4) },
  2: { 5: busca(t => 600 - 25 * t === 0), 7: 10000 + 2000 + 2400, 9: maximo(t => -5 * t * t + 20 * t)[1], 14: Math.max(...[...Array(50).keys()].filter(j => 800 + 600 * j <= 5000)) },
  3: { 1: 4 + 6 + 2, 7: 80 / 2 / 2 / 2, 9: maximo(p => -2 * p * p + 80 * p - 500)[0], 13: busca(d => 4 * 10 * d === 5 * 6 * 8), 15: busca(m => 2 * (3000 - 2 * m) + 3 * m === 5400) } };
for (const s of [1, 2, 3]) SIMULACROS[s - 1].preguntas.forEach((p, i) => { if (p.num !== undefined) assert.equal(p.num, num[s][i + 1], s + '.' + (i + 1)); });
const bien = (s, n, texto) => assert.equal(q(s, n).op[q(s, n).ok], texto);
const [vx, vy] = maximo(x => -x * x + 6 * x - 5);
bien(1, 7, `Un máximo en (${vx}; ${vy})`);
bien(1, 14, 'x < −3'); for (let x = -9; x < 9; x++) assert.equal(-2 * x + 1 > 7, x < -3);
bien(3, 14, 'x ≥ −5'); for (let x = -9; x < 9; x++) assert.equal(3 * (x - 2) <= 5 * x + 4, x >= -5);
bien(3, 8, '2 y 3'); for (const x of [2, 3]) assert.equal(x * x - 5 * x + 6, 0);
bien(3, 4, 'Con más de 50 minutos'); for (let m = 0; m < 200; m++) assert.equal(3000 + 50 * m < 1000 + 90 * m, m > 50);
bien(2, 4, 'y = −2x + 4'); bien(2, 13, 'Igual'); assert(Math.abs(1.25 * 0.8 - 1) < 1e-9);
assert.equal((800 * 0.8 ** 7).toFixed(0), '168'); assert.equal((262 * 0.64).toFixed(0), '168');
assert.equal((24.8 * 8 + 200).toFixed(1), '398.4');
assert(262 - 3 * (800 - 262) / 5 < 0 && 262 - 2 * (800 - 262) / 5 > 0); // el lineal da negativo recién en 2027
assert.deepEqual(maximo(p => p * (100 - p)), [50, 2500]);
console.log('Simulacros: todas las cuentas dan bien.');
