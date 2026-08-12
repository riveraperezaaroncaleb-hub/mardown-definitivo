import { Router } from 'express';
import { verificarToken, autorizarRol } from '../middleware/authMiddleware.js';
import {
  listarUsuarios,
  crearUsuario,
  editarUsuario,
  darDeBajaUsuario
} from '../controllers/userController.js';

const router = Router();

router.get('/', verificarToken, autorizarRol('administrador'), listarUsuarios);
router.post('/', verificarToken, autorizarRol('administrador'), crearUsuario);
router.put('/:id', verificarToken, autorizarRol('administrador'), editarUsuario);
router.delete('/:id', verificarToken, autorizarRol('administrador'), darDeBajaUsuario);

export default router;
