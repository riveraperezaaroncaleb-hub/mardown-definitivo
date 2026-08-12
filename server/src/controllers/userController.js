import bcrypt from 'bcryptjs';
import { db } from '../config/db.js';

const rolesValidos = ['administrador', 'docente', 'estudiante', 'familia'];

export function listarUsuarios(req, res) {
  const usuarios = db.prepare(`
    SELECT id, nombre_usuario, nombre_completo, rol
    FROM usuarios
    ORDER BY id
  `).all();

  return res.json({ usuarios });
}

export function crearUsuario(req, res) {
  const { nombreUsuario, contrasena, rol, nombreCompleto } = req.body;

  if (!nombreUsuario || !contrasena || !rol || !nombreCompleto) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }

  if (!rolesValidos.includes(rol)) {
    return res.status(400).json({ error: `Rol invalido. Roles permitidos: ${rolesValidos.join(', ')}.` });
  }

  const existente = db.prepare(`SELECT id FROM usuarios WHERE nombre_usuario = ?`).get(nombreUsuario);

  if (existente) {
    return res.status(409).json({ error: 'El nombre de usuario ya existe.' });
  }

  const hashContrasena = bcrypt.hashSync(contrasena, 10);

  const resultado = db.prepare(`
    INSERT INTO usuarios (nombre_usuario, hash_contrasena, rol, nombre_completo)
    VALUES (?, ?, ?, ?)
  `).run(nombreUsuario, hashContrasena, rol, nombreCompleto);

  return res.status(201).json({
    usuario: {
      id: resultado.lastInsertRowid,
      nombreUsuario,
      nombreCompleto,
      rol
    }
  });
}

export function editarUsuario(req, res) {
  const id = Number(req.params.id);
  const { nombreCompleto, rol, contrasena } = req.body;

  const existente = db.prepare(`SELECT id FROM usuarios WHERE id = ?`).get(id);

  if (!existente) {
    return res.status(404).json({ error: 'Usuario no encontrado.' });
  }

  if (rol && !rolesValidos.includes(rol)) {
    return res.status(400).json({ error: `Rol invalido. Roles permitidos: ${rolesValidos.join(', ')}.` });
  }

  let hashContrasena = null;

  if (contrasena) {
    hashContrasena = bcrypt.hashSync(contrasena, 10);
  }

  db.prepare(`
    UPDATE usuarios
    SET nombre_completo = COALESCE(?, nombre_completo),
        rol = COALESCE(?, rol),
        hash_contrasena = COALESCE(?, hash_contrasena)
    WHERE id = ?
  `).run(nombreCompleto ?? null, rol ?? null, hashContrasena, id);

  return res.json({ mensaje: 'Usuario actualizado correctamente.' });
}

export function darDeBajaUsuario(req, res) {
  const id = Number(req.params.id);

  if (id === req.usuario.id) {
    return res.status(400).json({ error: 'No puede darse de baja a si mismo.' });
  }

  const existente = db.prepare(`SELECT id FROM usuarios WHERE id = ?`).get(id);

  if (!existente) {
    return res.status(404).json({ error: 'Usuario no encontrado.' });
  }

  db.prepare(`DELETE FROM usuarios WHERE id = ?`).run(id);

  return res.json({ mensaje: 'Usuario dado de baja correctamente.' });
}
