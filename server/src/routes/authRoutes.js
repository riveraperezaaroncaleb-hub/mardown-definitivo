import { Router } from 'express';
import { iniciarSesion, obtenerPerfil } from '../controllers/authController.js';
import { verificarToken } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/login', iniciarSesion);
router.get('/perfil', verificarToken, obtenerPerfil);

export default router;
