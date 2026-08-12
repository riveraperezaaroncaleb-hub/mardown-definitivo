import { Router } from 'express';
import { verificarToken, autorizarRol } from '../middleware/authMiddleware.js';
import {
  listarCursosDocente,
  listarCursos,
  listarEstudiantesPorCurso,
  registrarCalificacion,
  consultarCalificaciones,
  consultarAsistencia
} from '../controllers/gradeController.js';

const router = Router();

router.get('/cursos', verificarToken, autorizarRol('docente'), listarCursosDocente);
router.get('/cursos-todos', verificarToken, autorizarRol('administrador'), listarCursos);
router.get('/cursos/:cursoId/estudiantes', verificarToken, autorizarRol('docente', 'administrador'), listarEstudiantesPorCurso);
router.post('/calificaciones', verificarToken, autorizarRol('docente', 'administrador'), registrarCalificacion);
router.get('/calificaciones/:estudianteId?', verificarToken, autorizarRol('docente', 'administrador', 'familia', 'estudiante'), consultarCalificaciones);
router.get('/asistencia/:estudianteId?', verificarToken, autorizarRol('docente', 'administrador', 'familia', 'estudiante'), consultarAsistencia);

export default router;
