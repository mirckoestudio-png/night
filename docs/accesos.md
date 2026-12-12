# Qué se puede leer desde las sesiones de Claude, y cómo

> Salió de `CLAUDE.md` el 2026-12-12 para que la memoria pese menos. Leelo cuando haga falta entrar a un sitio de una facultad o a una biblioteca.

## El entorno "night"

Las sesiones en la nube usan el entorno "night", que deja entrar a estos sitios (además de los comunes, como GitHub y los registros de paquetes):

| Sitio | Para qué | Desde |
|---|---|---|
| `www.undec.edu.ar` y `undec.edu.ar` | La web de la UNdeC | 2026-12-11 |
| `sites.google.com` | El sitio oficial de la LAyGD y el de estudiantes | 2026-12-11 |
| `thesqlbooklet.com` | Referencia de SQL en español (ejemplos de SQL Server: adaptarlos a SQLite) | 2026-12-12 |
| `eltiotech.com` | La base de ventas de ejemplo para Excel (no se sube al repositorio) | 2026-12-12 |
| `rdu.unc.edu.ar` | El Repositorio Digital de la UNC | 2026-12-12 |
| `sedici.unlp.edu.ar` | El repositorio de la UNLP (Libros de Cátedra) | 2026-12-12 |

Si una sesión nueva no puede entrar a alguno, revisá que esté en el entorno "night".

## Cómo se lee cada uno

- **Repositorio de la UNC:** la página se arma con JavaScript. Se lee con su API: `https://rdu.unc.edu.ar/server/api/discover/browses/subject/items?filterValue=<tema>`. Para bajar un archivo, `curl -L`.
- **SEDICI (UNLP):** su buscador pide comprobar que no sos un robot (no se intenta saltear). Se lee por OAI: `https://sedici.unlp.edu.ar/oai/request?verb=ListRecords&metadataPrefix=oai_dc&set=col_10915_27874` (Libros de Cátedra). Los PDF están en `/bitstream/handle/10915/<id>/Documento_completo.pdf?sequence=1`.
- **Google Drive públicos de la UNdeC y de la UNSL:** con el conector de Google Drive. La carpeta de cuadernillos de la Escuela de Ingeniería de la UNdeC es `1DeSAHFztEsDa1X71yIunGYm3patA5pIH`. El cuadernillo 2027 de la LAyGD es el archivo `1EiqUtQJti__SIFMS5CTBZvB6cdbcnFwZ` (unas 120.000 letras: guardalo en un archivo y leé solo la sección).

## Lo que no se puede leer

- La página de planes de la UNSL (`planesestudio.unsl.edu.ar`): solo anda por http, sin conexión segura.
- Los campus virtuales con usuario y contraseña (como `evirtual.unsl.edu.ar` y sus foros): la persona tiene que descargar el material o copiar el texto.
- Los videos: solo se conoce su título.

## Copia de los datos de Night en Drive (cuando la persona la pida)

1. `db_whoami` con el slug de Night da el id de la persona (no lo anotes en el repositorio).
2. `db_list` con `as_file` sobre `data/users/<id>/night/<tabla>`, para cada tabla de `app/datos.js` (capturas, estudio, prioridades, cierres, carreras, temas, repasos).
3. Un solo `.json` en la raíz de su Drive, `night-copia-AAAA-MM-DD.json`. **Nunca al repositorio:** es público y los cierres son personales.

La primera copia es del 2026-12-12 (solo tenía 2 marcas en Carreras).
