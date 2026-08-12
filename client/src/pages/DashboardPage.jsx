import { useAuth } from '../context/AuthContext.jsx';

const textosPorRol = {
  administrador: 'Gestion de usuarios, configuracion y control general del sistema.',
  docente: 'Carga de calificaciones, control de asistencia y publicacion de comunicados.',
  estudiante: 'Consulta de calificaciones, asistencias y comunicados.',
  familia: 'Consulta de calificaciones, asistencias y boletines oficiales.'
};

export default function DashboardPage() {
  const { usuario } = useAuth();

  return (
    <section className="panel">
      <h2>Bienvenido, {usuario.nombreCompleto}</h2>
      <p>{textosPorRol[usuario.rol]}</p>

      <div className="tarjetas">
        <div className="tarjeta">
          <h3>Calificaciones</h3>
          <p>Consulta o registra notas por curso y periodo.</p>
        </div>
        <div className="tarjeta">
          <h3>Asistencia</h3>
          <p>Consulta el registro de asistencias.</p>
        </div>
        <div className="tarjeta">
          <h3>Comunicados</h3>
          <p>Enterate de las novedades institucionales.</p>
        </div>
      </div>
    </section>
  );
}
