const API_URL = '/api';

async function peticion(ruta, opciones = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...(opciones.headers || {}) };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const respuesta = await fetch(`${API_URL}${ruta}`, { ...opciones, headers });

  const datos = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    throw new Error(datos.error || 'Error en la solicitud.');
  }

  return datos;
}

export const api = {
  login: (credenciales) => peticion('/auth/login', { method: 'POST', body: JSON.stringify(credenciales) }),
  perfil: () => peticion('/auth/perfil'),

  listarUsuarios: () => peticion('/usuarios'),
  crearUsuario: (datos) => peticion('/usuarios', { method: 'POST', body: JSON.stringify(datos) }),
  editarUsuario: (id, datos) => peticion(`/usuarios/${id}`, { method: 'PUT', body: JSON.stringify(datos) }),
  eliminarUsuario: (id) => peticion(`/usuarios/${id}`, { method: 'DELETE' }),

  listarCursosDocente: () => peticion('/academico/cursos'),
  listarCursosTodos: () => peticion('/academico/cursos-todos'),
  listarEstudiantesPorCurso: (cursoId) => peticion(`/academico/cursos/${cursoId}/estudiantes`),
  registrarCalificacion: (datos) => peticion('/academico/calificaciones', { method: 'POST', body: JSON.stringify(datos) }),
  consultarCalificaciones: (estudianteId) => peticion(`/academico/calificaciones/${estudianteId || ''}`),
  consultarAsistencia: (estudianteId) => peticion(`/academico/asistencia/${estudianteId || ''}`),

  listarComunicados: () => peticion('/comunicados'),
  publicarComunicado: (datos) => peticion('/comunicados', { method: 'POST', body: JSON.stringify(datos) })
};
