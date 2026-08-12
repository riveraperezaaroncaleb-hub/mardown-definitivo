import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const currentDir = dirname(fileURLToPath(import.meta.url));
const defaultPath = resolve(currentDir, '../../data/intranet.db');
const dbPath = resolve(process.env.DB_PATH || defaultPath);

mkdirSync(dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);

db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre_usuario TEXT NOT NULL UNIQUE,
    hash_contrasena TEXT NOT NULL,
    rol TEXT NOT NULL CHECK (rol IN ('administrador', 'docente', 'estudiante', 'familia')),
    nombre_completo TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS cursos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    docente_id INTEGER REFERENCES usuarios(id)
  );

  CREATE TABLE IF NOT EXISTS calificaciones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    estudiante_id INTEGER NOT NULL REFERENCES usuarios(id),
    curso_id INTEGER NOT NULL REFERENCES cursos(id),
    periodo INTEGER NOT NULL,
    calificacion REAL NOT NULL,
    UNIQUE (estudiante_id, curso_id, periodo)
  );

  CREATE TABLE IF NOT EXISTS comunicados (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    contenido TEXT NOT NULL,
    rol_destino TEXT CHECK (rol_destino IN ('administrador', 'docente', 'estudiante', 'familia', NULL)),
    publicado_por INTEGER REFERENCES usuarios(id),
    fecha_publicacion TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS asistencias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    estudiante_id INTEGER NOT NULL REFERENCES usuarios(id),
    curso_id INTEGER NOT NULL REFERENCES cursos(id),
    fecha TEXT NOT NULL,
    presente INTEGER NOT NULL DEFAULT 1,
    UNIQUE (estudiante_id, curso_id, fecha)
  );
`);
