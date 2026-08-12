import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const enlacesPorRol = {
  administrador: [
    { ruta: '/', etiqueta: 'Inicio' },
    { ruta: '/usuarios', etiqueta: 'Usuarios' },
    { ruta: '/notas', etiqueta: 'Notas' },
    { ruta: '/comunicados', etiqueta: 'Comunicados' }
  ],
  docente: [
    { ruta: '/', etiqueta: 'Inicio' },
    { ruta: '/notas', etiqueta: 'Cargar Notas' },
    { ruta: '/comunicados', etiqueta: 'Comunicados' }
  ],
  estudiante: [
    { ruta: '/', etiqueta: 'Inicio' },
    { ruta: '/notas', etiqueta: 'Mis Notas' },
    { ruta: '/comunicados', etiqueta: 'Comunicados' }
  ],
  familia: [
    { ruta: '/', etiqueta: 'Inicio' },
    { ruta: '/notas', etiqueta: 'Notas del Hijo' },
    { ruta: '/comunicados', etiqueta: 'Comunicados' }
  ]
};

export default function NavBar() {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  if (!usuario) {
    return null;
  }

  const enlaces = enlacesPorRol[usuario.rol] || [];

  function manejarCierre() {
    cerrarSesion();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar-marca">Intranet Escolar</Link>
      <nav aria-label="Navegacion principal">
        <ul className="navbar-enlaces">
          {enlaces.map((enlace) => (
            <li key={enlace.ruta}>
              <NavLink to={enlace.ruta} className={({ isActive }) => (isActive ? 'activo' : '')}>
                {enlace.etiqueta}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="navbar-usuario">
        <span>{usuario.nombreCompleto} ({usuario.rol})</span>
        <button type="button" onClick={manejarCierre}>Salir</button>
      </div>
    </header>
  );
}
