import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginForm() {
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError('');
    setEnviando(true);

    try {
      await iniciarSesion({ nombreUsuario, contrasena });
      const destino = location.state?.from?.pathname || '/';
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="login-formulario" onSubmit={manejarEnvio}>
      <h1 className="login-titulo">Intranet Escolar</h1>
      <p className="login-subtitulo">Ingrese con sus credenciales</p>

      <div className="campo">
        <label htmlFor="nombreUsuario">Usuario</label>
        <input
          id="nombreUsuario"
          type="text"
          value={nombreUsuario}
          onChange={(evento) => setNombreUsuario(evento.target.value)}
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="contrasena">Contrasena</label>
        <input
          id="contrasena"
          type="password"
          value={contrasena}
          onChange={(evento) => setContrasena(evento.target.value)}
          required
        />
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? 'Ingresando...' : 'Ingresar'}
      </button>

      <div className="login-ayuda">
        <p>Credenciales de prueba:</p>
        <ul>
          <li>admin / admin123</li>
          <li>docente01 / docente123</li>
          <li>estudiante01 / estudiante123</li>
          <li>familia01 / familia123</li>
        </ul>
      </div>
    </form>
  );
}
