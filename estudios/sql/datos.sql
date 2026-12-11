-- ============================================================
-- datos.sql: la base de práctica de SQL de Night
-- ------------------------------------------------------------
-- Tres tablas:
--   carreras  tus tres carreras (datos reales, de los planes de estudio)
--   materias  sus materias (reales; de la LAyGD, solo 1.º y 2.º año)
--   sesiones  sesiones de estudio INVENTADAS para practicar: no son las tuyas
-- Fuentes: estudios/LAyGD/carrera/plan-de-estudios.md,
--          estudios/UNdeC/tec-ciencia-de-datos/README.md,
--          estudios/UNdeC/tec-desarrollo-web/README.md
--          y las familias de estudios/comun/mapa-de-materias.md.
-- La usa .claude/skills/sql/consultar.py. Cada consulta arranca de cero
-- con estos datos, así que podés romper todo sin miedo.
-- ============================================================

CREATE TABLE carreras (
  id            INTEGER PRIMARY KEY,
  sigla         TEXT NOT NULL UNIQUE,
  nombre        TEXT NOT NULL,
  universidad   TEXT NOT NULL,
  modalidad     TEXT NOT NULL,
  cuatrimestres INTEGER NOT NULL,   -- cuánto dura la carrera
  materias      INTEGER NOT NULL    -- cuántas materias tiene en total
);

INSERT INTO carreras VALUES
  (1, 'LAyGD', 'Licenciatura en Análisis y Gestión de Datos', 'UNSL', 'a distancia', 9, 30),
  (2, 'TCD',   'Tecnicatura Universitaria en Ciencia de Datos', 'UNdeC', 'a distancia', 4, 16),
  (3, 'TDW',   'Tecnicatura Universitaria en Desarrollo Web',  'UNdeC', 'a distancia', 4, 16);

CREATE TABLE materias (
  id           INTEGER PRIMARY KEY,
  carrera_id   INTEGER NOT NULL REFERENCES carreras(id),  -- clave foránea
  nombre       TEXT NOT NULL,
  anio         INTEGER NOT NULL,
  cuatrimestre TEXT NOT NULL CHECK (cuatrimestre IN ('primero', 'segundo', 'anual')),
  familia      TEXT NOT NULL
);

INSERT INTO materias (carrera_id, nombre, anio, cuatrimestre, familia) VALUES
  -- LAyGD (UNSL), 1.º y 2.º año
  (1, 'Ciencia, Tecnología y Sociedad', 1, 'primero', 'Ética y proyecto'),
  (1, 'Introducción al Álgebra', 1, 'primero', 'Matemática'),
  (1, 'Cálculo I', 1, 'primero', 'Matemática'),
  (1, 'Álgebra Matricial', 1, 'segundo', 'Matemática'),
  (1, 'Elementos de Programación', 1, 'segundo', 'Programación'),
  (1, 'Introducción al Análisis y Gestión de Datos', 1, 'segundo', 'Estadística'),
  (1, 'Laboratorio de Datos', 2, 'primero', 'Bases de datos'),
  (1, 'Probabilidad Aplicada', 2, 'primero', 'Estadística'),
  (1, 'Modelos Paramétricos', 2, 'primero', 'Estadística'),
  (1, 'Inglés', 2, 'anual', 'Inglés'),
  (1, 'Técnicas de Muestreo', 2, 'segundo', 'Estadística'),
  (1, 'Modelos No Paramétricos', 2, 'segundo', 'Estadística'),
  (1, 'Cálculo II', 2, 'segundo', 'Matemática'),
  (1, 'Taller Integrador I', 2, 'segundo', 'Ética y proyecto'),
  -- Ciencia de Datos (UNdeC), las 16
  (2, 'Cálculo', 1, 'primero', 'Matemática'),
  (2, 'Álgebra', 1, 'primero', 'Matemática'),
  (2, 'Algoritmos y Estructuras de Datos', 1, 'primero', 'Programación'),
  (2, 'Probabilidad y Estadística', 1, 'primero', 'Estadística'),
  (2, 'Bases de Datos I', 1, 'segundo', 'Bases de datos'),
  (2, 'Infraestructura para Ciencia de Datos', 1, 'segundo', 'Bases de datos'),
  (2, 'Ciencia de Datos', 1, 'segundo', 'Inteligencia artificial'),
  (2, 'Ética y Legislación', 1, 'segundo', 'Ética y proyecto'),
  (2, 'Base de Datos II', 2, 'anual', 'Bases de datos'),
  (2, 'Aprendizaje Automático', 2, 'primero', 'Inteligencia artificial'),
  (2, 'Visualización de Datos', 2, 'primero', 'Inteligencia artificial'),
  (2, 'Redes Neuronales', 2, 'primero', 'Inteligencia artificial'),
  (2, 'Procesamiento de Imágenes y Visión por Computadora', 2, 'segundo', 'Inteligencia artificial'),
  (2, 'Aprendizaje Profundo', 2, 'segundo', 'Inteligencia artificial'),
  (2, 'Procesamiento del Lenguaje Natural', 2, 'segundo', 'Inteligencia artificial'),
  (2, 'Taller Integrador', 2, 'segundo', 'Ética y proyecto'),
  -- Desarrollo Web (UNdeC), las 16
  (3, 'Matemática I', 1, 'primero', 'Matemática'),
  (3, 'Algoritmos y Estructura de Datos', 1, 'primero', 'Programación'),
  (3, 'Inglés', 1, 'primero', 'Inglés'),
  (3, 'Sistemas I', 1, 'primero', 'Ética y proyecto'),
  (3, 'Bases de Datos I: Relacional', 1, 'segundo', 'Bases de datos'),
  (3, 'Programación Orientada a Objetos', 1, 'segundo', 'Programación'),
  (3, 'Arquitectura de Computadoras', 1, 'segundo', 'Computadoras y redes'),
  (3, 'Ética y Legislación', 1, 'segundo', 'Ética y proyecto'),
  (3, 'Bases de Datos II: No Relacional', 2, 'primero', 'Bases de datos'),
  (3, 'Sistemas Operativos', 2, 'primero', 'Computadoras y redes'),
  (3, 'Diseño de Aplicaciones Web I', 2, 'primero', 'Programación'),
  (3, 'Tecnología de Comunicaciones', 2, 'segundo', 'Computadoras y redes'),
  (3, 'Diseño de Aplicaciones Web II', 2, 'segundo', 'Programación'),
  (3, 'Seguridad y Testing en Aplicaciones Web', 2, 'segundo', 'Computadoras y redes'),
  (3, 'Desarrollo Móvil', 2, 'segundo', 'Programación'),
  (3, 'Taller Integrador', 2, 'segundo', 'Ética y proyecto');

-- Sesiones de estudio INVENTADAS (para practicar consultas, no son reales).
-- comprension: del 1 (no entendí nada) al 5 (lo puedo explicar). NULL = no la anotaste.
CREATE TABLE sesiones (
  id          INTEGER PRIMARY KEY,
  fecha       TEXT NOT NULL,     -- AAAA-MM-DD: así se ordena bien
  area        TEXT NOT NULL,
  tema        TEXT NOT NULL,
  minutos     INTEGER NOT NULL CHECK (minutos > 0),
  comprension INTEGER CHECK (comprension BETWEEN 1 AND 5)
);

INSERT INTO sesiones (fecha, area, tema, minutos, comprension) VALUES
  ('2026-12-11', 'Lógica',    'Proposiciones',               45, 4),
  ('2026-12-11', 'Lógica',    'Conectores Y, O, NO',          30, 3),
  ('2026-12-12', 'Lógica',    'Tablas de verdad',             60, 3),
  ('2026-12-12', 'Lógica',    'Condicional',                  25, 2),
  ('2026-12-13', 'Lógica',    'Repaso Feynman',               40, 4),
  ('2026-12-14', 'Excel',     'Fórmulas y referencias',       50, 4),
  ('2026-12-14', 'Excel',     'Referencias absolutas ($)',    20, NULL),
  ('2026-12-15', 'Conjuntos', 'Unión e intersección',         35, 5),
  ('2026-12-15', 'Conjuntos', 'Diferencia y diagramas de Venn', 30, 4),
  ('2026-12-16', 'Excel',     'Ordenar y filtrar',            45, 3),
  ('2026-12-16', 'Lógica',    'Repaso de tablas de verdad',   15, 4),
  ('2026-12-17', 'Conjuntos', 'Repaso con preguntas',         30, NULL),
  ('2026-12-17', 'Excel',     'Gráficos simples',             40, 2);
