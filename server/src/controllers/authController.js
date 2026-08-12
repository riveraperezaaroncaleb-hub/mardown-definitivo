import bcrypt from 'bcryptjs';
import { db } from '../config/db.js';
import { generarToken } from '../middleware/authMiddleware.js';

export function iniciarSesion(req, res) {
  const { nombreUsuario, contrasena } = req.body;

  if (!nombreUsuario || !contrasena) {
    return res.status(400).json({ error: 'Debe ingresar usuario y contrasena.' });
  }

  const usuario = db.prepare(`SELECT * FROM usuarios WHERE nombre_usuario = ?`).get(nombreUsuario);

  if (!usuario || !bcrypt.compareSync(contrasena, usuario.hash_contrasena)) {
    return res.status(401).json({ error: 'Credenciales invalidas.' });
  }

  const token = generarToken(usuario);

  return res.json({
    token,
    usuario: {
      id: usuario.id,
      nombreUsuario: usuario.nombreUsuario,
      nombreCompleto: usuario.nombreCompleto,
      rol: usuario.rol
    }
  });
}

export function obtenerPerfil(req, res) {
  const usuario = db.prepare(`
    SELECT id, nombre_usuario, nombre_completo, rol
    FROM usuarios
    WHERE id = ?
  `).get(req.usuario.id);

  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado.' });
  }

  return res.json({ usuario });
}
