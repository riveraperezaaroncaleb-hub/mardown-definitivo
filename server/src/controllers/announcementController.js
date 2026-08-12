import { db } from '../config/db.js';

export function listarComunicados(req, res) {
  const rol = req.usuario.rol;

  const comunicados = db.prepare(`
    SELECT com.id, com.titulo, com.contenido, com.rol_destino, com.fecha_publicacion,
           u.nombre_completo AS publicadoPor
    FROM comunicados com
    LEFT JOIN usuarios u ON u.id = com.publicado_por
    WHERE com.rol_destino IS NULL OR com.rol_destino = ?
    ORDER BY com.fecha_publicacion DESC
  `).all(rol);

  return res.json({ comunicados });
}

export function publicarComunicado(req, res) {
  const { titulo, contenido, rolDestino } = req.body;

  if (!titulo || !contenido) {
    return res.status(400).json({ error: 'El titulo y el contenido son obligatorios.' });
  }

  if (rolDestino && !['administrador', 'docente', 'estudiante', 'familia'].includes(rolDestino)) {
    return res.status(400).json({ error: 'Rol de destino invalido.' });
  }

  const resultado = db.prepare(`
    INSERT INTO comunicados (titulo, contenido, rol_destino, publicado_por, fecha_publicacion)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    titulo,
    contenido,
    rolDestino ?? null,
    req.usuario.id,
    new Date().toISOString()
  );

  return res.status(201).json({
    comunicado: {
      id: resultado.lastInsertRowid,
      titulo,
      contenido,
      rolDestino: rolDestino ?? null
    }
  });
}
