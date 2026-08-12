import { db } from '../config/db.js';

export function listarCursosDocente(req, res) {
  const cursos = db.prepare(`
    SELECT id, nombre
    FROM cursos
    WHERE docente_id = ?
    ORDER BY nombre
  `).all(req.usuario.id);

  return res.json({ cursos });
}

export function listarCursos(req, res) {
  const cursos = db.prepare(`
    SELECT c.id, c.nombre, u.nombre_completo AS docente
    FROM cursos c
    LEFT JOIN usuarios u ON u.id = c.docente_id
    ORDER BY c.nombre
  `).all();

  return res.json({ cursos });
}

export function listarEstudiantesPorCurso(req, res) {
  const cursoId = Number(req.params.cursoId);

  const curso = db.prepare(`
    SELECT id, nombre, docente_id
    FROM cursos
    WHERE id = ?
  `).get(cursoId);

  if (!curso) {
    return res.status(404).json({ error: 'Curso no encontrado.' });
  }

  if (req.usuario.rol === 'docente' && curso.docente_id !== req.usuario.id) {
    return res.status(403).json({ error: 'Solo puede gestionar sus propios cursos.' });
  }

  const estudiantes = db.prepare(`
    SELECT u.id, u.nombre_completo
    FROM usuarios u
    INNER JOIN calificaciones n ON n.estudiante_id = u.id
    WHERE n.curso_id = ?
    GROUP BY u.id
    ORDER BY u.nombre_completo
  `).all(cursoId);

  return res.json({ curso, estudiantes });
}

export function registrarCalificacion(req, res) {
  const { estudianteId, cursoId, periodo, calificacion } = req.body;

  if (!estudianteId || !cursoId || !periodo || calificacion === undefined) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }

  if (Number.isNaN(Number(calificacion)) || calificacion < 1 || calificacion > 10) {
    return res.status(400).json({ error: 'La calificacion debe estar entre 1 y 10.' });
  }

  const curso = db.prepare(`SELECT id, docente_id FROM cursos WHERE id = ?`).get(cursoId);

  if (!curso) {
    return res.status(404).json({ error: 'Curso no encontrado.' });
  }

  if (req.usuario.rol === 'docente' && curso.docente_id !== req.usuario.id) {
    return res.status(403).json({ error: 'Solo puede cargar notas en sus propios cursos.' });
  }

  db.prepare(`
    INSERT INTO calificaciones (estudiante_id, curso_id, periodo, calificacion)
    VALUES (?, ?, ?, ?)
    ON CONFLICT (estudiante_id, curso_id, periodo)
    DO UPDATE SET calificacion = excluded.calificacion
  `).run(estudianteId, cursoId, periodo, Number(calificacion));

  return res.status(201).json({ mensaje: 'Calificacion registrada correctamente.' });
}

export function consultarCalificaciones(req, res) {
  const parametroEstudiante = req.params.estudianteId || req.usuario.id;
  const estudianteId = Number(parametroEstudiante);

  if (req.usuario.rol === 'estudiante' && estudianteId !== req.usuario.id) {
    return res.status(403).json({ error: 'Solo puede consultar sus propias calificaciones.' });
  }

  const calificaciones = db.prepare(`
    SELECT n.id, c.nombre AS curso, n.periodo, n.calificacion
    FROM calificaciones n
    INNER JOIN cursos c ON c.id = n.curso_id
    WHERE n.estudiante_id = ?
    ORDER BY c.nombre, n.periodo
  `).all(estudianteId);

  return res.json({ calificaciones });
}

export function consultarAsistencia(req, res) {
  const estudianteId = Number(req.params.estudianteId || req.usuario.id);

  if (req.usuario.rol === 'estudiante' && estudianteId !== req.usuario.id) {
    return res.status(403).json({ error: 'Solo puede consultar su propia asistencia.' });
  }

  const asistencias = db.prepare(`
    SELECT id, curso_id, fecha, presente
    FROM asistencias
    WHERE estudiante_id = ?
    ORDER BY fecha DESC
  `).all(estudianteId);

  return res.json({ asistencias });
}
