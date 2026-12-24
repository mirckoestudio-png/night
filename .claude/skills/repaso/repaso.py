#!/usr/bin/env python3
"""repaso.py — el mazo de tarjetas con repaso espaciado de Night.

Las tarjetas viven en estudios/repaso/tarjetas.json, dentro del repositorio,
así no se pierden aunque la sesión de Claude Code se cierre.

Cómo decide cuándo vuelve una tarjeta (sistema de cajas de Leitner):
- Cada tarjeta está en una "caja". Cuanto más alta la caja, más días tarda en volver.
- Días de espera por caja: 1, 3, 7, 14, 30, 60, 120.
- "bien": sube una caja.  "duda": se queda y vuelve en la mitad del tiempo.
  "mal": vuelve a la caja 0 y aparece mañana.
- Una tarjeta puede estar atada a un tema del plan (campo "plan", el id de PLAN_TEMAS). Esa tarjeta
  "duerme" hasta que marcás ese tema como hecho en la pestaña Temas de Night:
  no tiene sentido repasar algo que todavía no estudiaste.

Uso (desde la raíz del repositorio):
  python3 .claude/skills/repaso/repaso.py hoy [--max 15] [--hechos logica-1,numeros-1]
  python3 .claude/skills/repaso/repaso.py ver <id>
  python3 .claude/skills/repaso/repaso.py responder <id> bien|duda|mal
  python3 .claude/skills/repaso/repaso.py agregar --tema "Lógica I" --pregunta "..." --respuesta "..." --fuente "..." [--plan logica-2]
  python3 .claude/skills/repaso/repaso.py editar <id> [--pregunta "..."] [--respuesta "..."]
  python3 .claude/skills/repaso/repaso.py resumen [--corto]
Todas aceptan --fecha AAAA-MM-DD para probar con otro día.
"""
import argparse
import json
import os
import re
import sys
import tempfile
import unicodedata
from datetime import date, datetime, timedelta, timezone

INTERVALOS = [1, 3, 7, 14, 30, 60, 120]
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
ARCHIVO = os.path.join(RAIZ, 'estudios', 'repaso', 'tarjetas.json')
# Argentina no tiene horario de verano: siempre es UTC-3.
ARGENTINA = timezone(timedelta(hours=-3))


def hoy(args):
    if getattr(args, 'fecha', None):
        return date.fromisoformat(args.fecha)
    return datetime.now(ARGENTINA).date()


def cargar():
    if not os.path.exists(ARCHIVO):
        return {'version': 1, 'tarjetas': []}
    with open(ARCHIVO, encoding='utf-8') as f:
        return json.load(f)


def guardar(datos):
    # Se escribe en un archivo temporal y después se reemplaza: si algo falla
    # a mitad de camino, el mazo viejo queda entero.
    carpeta = os.path.dirname(ARCHIVO)
    os.makedirs(carpeta, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=carpeta, suffix='.tmp')
    with os.fdopen(fd, 'w', encoding='utf-8') as f:
        json.dump(datos, f, ensure_ascii=False, indent=2)
        f.write('\n')
    os.replace(tmp, ARCHIVO)


def buscar(datos, id_):
    for t in datos['tarjetas']:
        if t['id'] == id_:
            return t
    sys.exit(f'No encontré la tarjeta "{id_}". Mirá los id con: repaso.py hoy')


def despierta(t, hechos):
    # Sin la lista de temas hechos (hechos = None), solo cuenta la fecha.
    return hechos is None or not t.get('plan') or t['plan'] in hechos


def vencidas(datos, dia, hechos=None):
    lista = [t for t in datos['tarjetas'] if date.fromisoformat(t['proxima']) <= dia and despierta(t, hechos)]
    return sorted(lista, key=lambda t: (t['proxima'], t['caja'], t['id']))


def lista_hechos(texto):
    return None if texto is None else {f.strip() for f in texto.split(',') if f.strip()}


def cmd_hoy(args):
    datos = cargar()
    dia = hoy(args)
    hechos = lista_hechos(args.hechos)
    lista = vencidas(datos, dia, hechos)
    dormidas = 0 if hechos is None else len([t for t in datos['tarjetas'] if not despierta(t, hechos)])
    if dormidas:
        print(f'{dormidas} tarjeta(s) esperan a que marques su tema en Temas.')
    if not lista:
        print(f'Hoy ({dia}) no tenés tarjetas para repasar.')
        return
    print(f'Hoy ({dia}) tenés {len(lista)} tarjeta(s) para repasar.')
    for t in lista[:args.max]:
        print(f'- [{t["id"]}] ({t["tema"]}, caja {t["caja"]}) {t["pregunta"]}')
    if len(lista) > args.max:
        print(f'… y {len(lista) - args.max} más. Conviene no pasar de {args.max} por sesión.')


def cmd_ver(args):
    t = buscar(cargar(), args.id)
    print(f'Pregunta: {t["pregunta"]}')
    print(f'Respuesta: {t["respuesta"]}')
    if t.get('fuente'):
        print(f'Fuente: {t["fuente"]}')


def cmd_responder(args):
    datos = cargar()
    dia = hoy(args)
    t = buscar(datos, args.id)
    if args.resultado == 'bien':
        t['caja'] = min(t['caja'] + 1, len(INTERVALOS) - 1)
        espera = INTERVALOS[t['caja']]
    elif args.resultado == 'duda':
        espera = max(1, INTERVALOS[t['caja']] // 2)
    else:
        t['caja'] = 0
        espera = 1
    t['proxima'] = (dia + timedelta(days=espera)).isoformat()
    t.setdefault('historial', []).append({'fecha': dia.isoformat(), 'resultado': args.resultado})
    guardar(datos)
    print(f'[{t["id"]}] {args.resultado}: ahora está en la caja {t["caja"]} y vuelve el {t["proxima"]} (en {espera} día(s)).')


def slug(texto):
    texto = unicodedata.normalize('NFD', texto).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', texto.lower()).strip('-') or 'tema'


def fecha_del_tema(id_):
    # Lee la fecha del tema en app/plan.js. Así un id mal escrito se descubre acá.
    with open(os.path.join(RAIZ, 'app', 'plan.js'), encoding='utf-8') as f:
        m = re.search(r"^  '" + re.escape(id_) + r"': \{\n    fecha: '([\d-]+)'", f.read(), re.M)
    if not m:
        sys.exit(f'No hay ningún tema "{id_}" en app/plan.js.')
    return m.group(1)


def cmd_agregar(args):
    datos = cargar()
    dia = hoy(args)
    # Si la tarjeta es de un tema del plan, aparece por primera vez al día siguiente de ese tema.
    primera = dia + timedelta(days=INTERVALOS[0])
    if args.plan:
        primera = max(primera, date.fromisoformat(fecha_del_tema(args.plan)) + timedelta(days=1))
    base = slug(args.tema)
    usados = [int(m.group(1)) for t in datos['tarjetas'] if (m := re.fullmatch(re.escape(base) + r'-(\d+)', t['id']))]
    id_ = f'{base}-{(max(usados) if usados else 0) + 1:03d}'
    nueva = {
        'id': id_,
        'tema': args.tema,
        'pregunta': args.pregunta.strip(),
        'respuesta': args.respuesta.strip(),
        'fuente': (args.fuente or '').strip(),
        'creada': dia.isoformat(),
        'caja': 0,
        'proxima': primera.isoformat(),
        'historial': [],
    }
    if args.plan:
        nueva['plan'] = args.plan
    datos['tarjetas'].append(nueva)
    guardar(datos)
    print(f'Tarjeta [{id_}] agregada. La primera vez aparece el {primera.isoformat()}' + (f', si ya marcaste el tema {args.plan}.' if args.plan else '.'))


def cmd_editar(args):
    # Para corregir una tarjeta sin perder su caja ni su historial.
    datos = cargar()
    t = buscar(datos, args.id)
    if not (args.pregunta or args.respuesta):
        sys.exit('Decime qué cambiar: --pregunta, --respuesta o las dos.')
    if args.pregunta:
        t['pregunta'] = args.pregunta.strip()
    if args.respuesta:
        t['respuesta'] = args.respuesta.strip()
    guardar(datos)
    print(f'Tarjeta [{t["id"]}] corregida. Sigue en la caja {t["caja"]}.')


def cmd_resumen(args):
    datos = cargar()
    dia = hoy(args)
    total = len(datos['tarjetas'])
    hoy_n = len(vencidas(datos, dia))
    semana = len([t for t in datos['tarjetas'] if dia < date.fromisoformat(t['proxima']) <= dia + timedelta(days=7)])
    if args.corto:
        print(f'Repaso espaciado: {hoy_n} tarjeta(s) para hoy, de {total} en el mazo. Se repasan con /repaso.')
        return
    print(f'Mazo: {total} tarjetas. Para hoy ({dia}): {hoy_n}. En los próximos 7 días: {semana}.')
    cajas = {}
    for t in datos['tarjetas']:
        cajas[t['caja']] = cajas.get(t['caja'], 0) + 1
    for c in sorted(cajas):
        print(f'- Caja {c} (vuelve cada {INTERVALOS[c]} día(s)): {cajas[c]} tarjeta(s)')
    temas = {}
    for t in datos['tarjetas']:
        temas[t['tema']] = temas.get(t['tema'], 0) + 1
    print('Temas: ' + ', '.join(f'{k} ({v})' for k, v in sorted(temas.items())))


def main():
    p = argparse.ArgumentParser(description='Repaso espaciado de Night')
    p.add_argument('--fecha', help='usar otro día (AAAA-MM-DD), para probar')
    sub = p.add_subparsers(dest='cmd', required=True)
    s = sub.add_parser('hoy'); s.add_argument('--max', type=int, default=15)
    s.add_argument('--hechos', help='id de los temas marcados como hechos en Temas, separados por coma'); s.set_defaults(f=cmd_hoy)
    s = sub.add_parser('ver'); s.add_argument('id'); s.set_defaults(f=cmd_ver)
    s = sub.add_parser('responder'); s.add_argument('id'); s.add_argument('resultado', choices=['bien', 'duda', 'mal']); s.set_defaults(f=cmd_responder)
    s = sub.add_parser('agregar')
    s.add_argument('--tema', required=True); s.add_argument('--pregunta', required=True)
    s.add_argument('--respuesta', required=True); s.add_argument('--fuente', default='')
    s.add_argument('--plan', help='id del tema en app/plan.js (por ejemplo sql-3): la tarjeta duerme hasta que lo marques')
    s.set_defaults(f=cmd_agregar)
    s = sub.add_parser('editar'); s.add_argument('id')
    s.add_argument('--pregunta'); s.add_argument('--respuesta'); s.set_defaults(f=cmd_editar)
    s = sub.add_parser('resumen'); s.add_argument('--corto', action='store_true'); s.set_defaults(f=cmd_resumen)
    # --fecha se puede poner antes o después del comando
    argv = sys.argv[1:]
    fecha = None
    if '--fecha' in argv:
        i = argv.index('--fecha')
        fecha = argv[i + 1]
        del argv[i:i + 2]
    args = p.parse_args(argv)
    args.fecha = fecha
    args.f(args)


if __name__ == '__main__':
    main()
