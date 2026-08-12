import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

const roles = ['administrador', 'docente', 'estudiante', 'familia'];

export default function UsersPage() {
  const { usuario } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState({
    nombreUsuario: '',
    contrasena: '',
    rol: 'estudiante',
    nombreCompleto: ''
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  async function cargarUsuarios() {
    try {
      const datos = await api.listarUsuarios();
      setUsuarios(datos.usuarios);
    } catch (err) {
      setError(err.message);
    }
  }

  function manejarCambio(evento) {
    setFormulario({ ...formulario, [evento.target.name]: evento.target.value });
  }

  async function manejarAlta(evento) {
    evento.preventDefault();
    setError('');

    try {
      await api.crearUsuario(formulario);
      setFormulario({ nombreUsuario: '', contrasena: '', rol: 'estudiante', nombreCompleto: '' });
      await cargarUsuarios();
    } catch (err) {
      setError(err.message);
    }
  }

  async function manejarBaja(id) {
    if (!window.confirm('Esta seguro de dar de baja al usuario?')) {
      return;
    }

    setError('');

    try {
      await api.eliminarUsuario(id);
      await cargarUsuarios();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="panel">
      <h2>Gestion de Usuarios</h2>

      {error && <p className="error" role="alert">{error}</p>}

      <form className="formulario-fila" onSubmit={manejarAlta}>
        <div className="campo">
          <label htmlFor="nombreCompleto">Nombre completo</label>
          <input
            id="nombreCompleto"
            name="nombreCompleto"
            type="text"
            value={formulario.nombreCompleto}
            onChange={manejarCambio}
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="nombreUsuario">Usuario</label>
          <input
            id="nombreUsuario"
            name="nombreUsuario"
            type="text"
            value={formulario.nombreUsuario}
            onChange={manejarCambio}
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="contrasena">Contrasena</label>
          <input
            id="contrasena"
            name="contrasena"
            type="password"
            value={formulario.contrasena}
            onChange={manejarCambio}
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="rol">Rol</label>
          <select id="rol" name="rol" value={formulario.rol} onChange={manejarCambio}>
            {roles.map((rol) => (
              <option key={rol} value={rol}>{rol}</option>
            ))}
          </select>
        </div>
        <button type="submit">Crear usuario</button>
      </form>

      <table className="tabla">
        <caption>Listado de usuarios del sistema</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Nombre</th>
            <th scope="col">Usuario</th>
            <th scope="col">Rol</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nombreCompleto}</td>
              <td>{item.nombreUsuario}</td>
              <td>{item.rol}</td>
              <td>
                <button
                  type="button"
                  onClick={() => manejarBaja(item.id)}
                  disabled={item.id === usuario.id}
                >
                  Dar de baja
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
