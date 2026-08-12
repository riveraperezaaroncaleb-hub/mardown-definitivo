import { Router } from 'express';
import { verificarToken, autorizarRol } from '../middleware/authMiddleware.js';
import { listarComunicados, publicarComunicado } from '../controllers/announcementController.js';

const router = Router();

router.get('/', verificarToken, listarComunicados);
router.post('/', verificarToken, autorizarRol('administrador', 'docente'), publicarComunicado);

export default router;
