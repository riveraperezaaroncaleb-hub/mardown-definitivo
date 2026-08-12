import { db } from './db.js';
import bcrypt from 'bcryptjs';

function hashContrasena(contrasena) {
  return bcrypt.hashSync(contrasena, 10);
}

function seedUsuarios() {
  const usuarios = [
    { nombreUsuario: 'admin', rol: 'administrador', nombreCompleto: 'Administrador del Colegio', contrasena: 'admin123' },
    { nombreUsuario: 'docente01', rol: 'docente', nombreCompleto: 'Prof. Laura Gomez', contrasena: 'docente123' },
    { nombreUsuario: 'docente02', rol: 'docente', nombreCompleto: 'Prof. Carlos Ruiz', contrasena: 'docente123' },
    { nombreUsuario: 'estudiante01', rol: 'estudiante', nombreCompleto: 'Estudiante de Prueba', contrasena: 'estudiante123' },
    { nombreUsuario: 'familia01', rol: 'familia', nombreCompleto: 'Familia de Prueba', contrasena: 'familia123' }
  ];

  for (const usuario of usuarios) {
    db.prepare(`
      INSERT OR IGNORE INTO usuarios (nombre_usuario, hash_contrasena, rol, nombre_completo)
      VALUES (?, ?, ?, ?)
    `).run(usuario.nombreUsuario, hashContrasena(usuario.contrasena), usuario.rol, usuario.nombreCompleto);
  }
}

function seedCursos() {
  const docenteUno = db.prepare(`SELECT id FROM usuarios WHERE nombre_usuario = ?`).get('docente01');
  const docenteDos = db.prepare(`SELECT id FROM usuarios WHERE nombre_usuario = ?`).get('docente02');

  db.prepare(`INSERT OR IGNORE INTO cursos (id, nombre, docente_id) VALUES (1, 'Matematica', ?)`).run(docenteUno.id);
  db.prepare(`INSERT OR IGNORE INTO cursos (id, nombre, docente_id) VALUES (2, 'Lengua', ?)`).run(docenteUno.id);
  db.prepare(`INSERT OR IGNORE INTO cursos (id, nombre, docente_id) VALUES (3, 'Ciencias Naturales', ?)`).run(docenteDos.id);
}

function seedCalificaciones() {
  const estudiante = db.prepare(`SELECT id FROM usuarios WHERE nombre_usuario = ?`).get('estudiante01');

  const calificaciones = [
    { cursoId: 1, periodo: 1, calificacion: 8.5 },
    { cursoId: 1, periodo: 2, calificacion: 9.0 },
    { cursoId: 2, periodo: 1, calificacion: 7.0 },
    { cursoId: 2, periodo: 2, calificacion: 7.5 },
    { cursoId: 3, periodo: 1, calificacion: 9.5 },
    { cursoId: 3, periodo: 2, calificacion: 8.0 }
  ];

  for (const item of calificaciones) {
    db.prepare(`
      INSERT OR IGNORE INTO calificaciones (estudiante_id, curso_id, periodo, calificacion)
      VALUES (?, ?, ?, ?)
    `).run(estudiante.id, item.cursoId, item.periodo, item.calificacion);
  }

  const asistencias = [
    { cursoId: 1, fecha: '2026-03-02', presente: 1 },
    { cursoId: 1, fecha: '2026-03-04', presente: 1 },
    { cursoId: 1, fecha: '2026-03-06', presente: 0 },
    { cursoId: 2, fecha: '2026-03-03', presente: 1 },
    { cursoId: 3, fecha: '2026-03-05', presente: 1 }
  ];

  for (const item of asistencias) {
    db.prepare(`
      INSERT OR IGNORE INTO asistencias (estudiante_id, curso_id, fecha, presente)
      VALUES (?, ?, ?, ?)
    `).run(estudiante.id, item.cursoId, item.fecha, item.presente);
  }
}

function seedComunicados() {
  const admin = db.prepare(`SELECT id FROM usuarios WHERE nombre_usuario = ?`).get('admin');

  db.prepare(`
    INSERT OR IGNORE INTO comunicados (id, titulo, contenido, rol_destino, publicado_por, fecha_publicacion)
    VALUES (1, 'Inicio de clases', 'Las clases del ciclo lectivo 2026 comienzan el 2 de marzo.', NULL, ?, '2026-03-01')
  `).run(admin.id);

  db.prepare(`
    INSERT OR IGNORE INTO comunicados (id, titulo, contenido, rol_destino, publicado_por, fecha_publicacion)
    VALUES (2, 'Reunion de docentes', 'Reunion obligatoria de planificacion el viernes a las 14:00.', 'docente', ?, '2026-03-05')
  `).run(admin.id);

  db.prepare(`
    INSERT OR IGNORE INTO comunicados (id, titulo, contenido, rol_destino, publicado_por, fecha_publicacion)
    VALUES (3, 'Entrega de boletines', 'Los boletines del primer periodo se entregan la ultima semana.', 'familia', ?, '2026-03-10')
  `).run(admin.id);
}

function seed() {
  db.exec('PRAGMA foreign_keys = ON;');
  seedUsuarios();
  seedCursos();
  seedCalificaciones();
  seedComunicados();
  console.log('Base de datos inicializada con datos de prueba.');
}

seed();
