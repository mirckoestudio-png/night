#!/usr/bin/env python3
"""consultar.py — la consola de práctica de SQL de Night.

Arma una base de datos nueva en memoria con estudios/sql/datos.sql y corre
tu consulta. Cada vez arranca de cero: podés borrar o cambiar datos sin miedo.
Usa SQLite, el mismo motor que hay adentro de los celulares y de muchas apps.

Uso (desde la raíz del repositorio):
  python3 .claude/skills/sql/consultar.py "SELECT * FROM carreras;"
  python3 .claude/skills/sql/consultar.py --tablas        (qué tablas y columnas hay)
  echo "SELECT ...; SELECT ...;" | python3 .claude/skills/sql/consultar.py
Si mandás varias instrucciones separadas por ";", muestra el resultado de cada una.
"""
import os
import sqlite3
import sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
DATOS = os.path.join(RAIZ, 'estudios', 'sql', 'datos.sql')
MAX_FILAS = 60

PISTAS = [
    ('no such table', 'Esa tabla no existe. Mirá cuáles hay con --tablas (¿está bien escrita? ¿en singular o en plural?).'),
    ('no such column', 'Esa columna no existe en la tabla. Mirá las columnas con --tablas. Si es un texto, va entre comillas simples: \'Lógica\'.'),
    ('syntax error', 'Hay algo mal escrito cerca de la palabra que nombra el error. Revisá comas, comillas y el orden: SELECT … FROM … WHERE … GROUP BY … ORDER BY.'),
    ('ambiguous column', 'Dos tablas tienen una columna con ese nombre. Aclarala con la tabla adelante: materias.id o carreras.id.'),
    ('misuse of aggregate', 'Una función como COUNT o SUM no puede ir en el WHERE. Para filtrar grupos se usa HAVING.'),
    ('constraint failed', 'Rompiste una regla de la tabla (por ejemplo, un valor que no puede faltar o que no puede repetirse).'),
]


def nueva_base():
    con = sqlite3.connect(':memory:')
    con.execute('PRAGMA foreign_keys = ON')
    with open(DATOS, encoding='utf-8') as f:
        con.executescript(f.read())
    return con


def mostrar(cur):
    cols = [d[0] for d in cur.description]
    filas = cur.fetchall()
    texto = [[('NULL' if v is None else str(v)) for v in f] for f in filas[:MAX_FILAS]]
    anchos = [max([len(c)] + [len(f[i]) for f in texto]) for i, c in enumerate(cols)]
    linea = ' | '.join(c.ljust(anchos[i]) for i, c in enumerate(cols))
    print(linea)
    print('-+-'.join('-' * a for a in anchos))
    for f in texto:
        print(' | '.join(v.ljust(anchos[i]) for i, v in enumerate(f)))
    extra = f' (muestro las primeras {MAX_FILAS})' if len(filas) > MAX_FILAS else ''
    print(f'({len(filas)} fila{"s" if len(filas) != 1 else ""}{extra})')


def tablas(con):
    for (nombre,) in con.execute("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name"):
        filas = con.execute(f'SELECT COUNT(*) FROM "{nombre}"').fetchone()[0]
        cols = con.execute(f'PRAGMA table_info("{nombre}")').fetchall()
        print(f'{nombre} ({filas} filas): ' + ', '.join(f'{c[1]} {c[2]}' for c in cols))


def instrucciones(texto):
    # Corta en cada ";" que cierra una instrucción (no en los que están dentro de un texto).
    actual = ''
    for letra in texto:
        actual += letra
        if letra == ';' and sqlite3.complete_statement(actual):
            if actual.strip() != ';':
                yield actual.strip()
            actual = ''
    if actual.strip() and not actual.strip().startswith('--'):
        yield actual.strip() + ';'


def main():
    args = sys.argv[1:]
    con = nueva_base()
    if args and args[0] == '--tablas':
        tablas(con)
        return
    texto = ' '.join(args) if args else sys.stdin.read()
    if not texto.strip():
        sys.exit(__doc__)
    hubo_error = False
    for sql in instrucciones(texto):
        print(f'> {sql}')
        try:
            cur = con.execute(sql)
            if cur.description:
                mostrar(cur)
            else:
                print(f'Listo ({cur.rowcount if cur.rowcount >= 0 else 0} fila(s) afectada(s)). '
                      'Ojo: los cambios se borran cuando termina esta ejecución.')
        except sqlite3.Error as e:
            hubo_error = True
            msg = str(e)
            print(f'Error de SQL: {msg}')
            for clave, pista in PISTAS:
                if clave in msg.lower():
                    print(f'Pista: {pista}')
                    break
        print()
    sys.exit(1 if hubo_error else 0)


if __name__ == '__main__':
    main()
