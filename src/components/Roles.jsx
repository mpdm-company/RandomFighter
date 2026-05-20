import "./Roles.css";

const FIGHTER_FEATURES = [
  "Registro de perfil y categoría de peso",
  "Visualización de tu próximo rival",
  "Historial de combates",
  "Estado de disponibilidad",
];

const MANAGER_FEATURES = [
  "Vista completa de alumnos registrados",
  "Asignación y validación de combates",
  "Control de pagos de forma automatizada",
  "Registro de asistencias",
];

export default function Roles() {
  return (
    <section className="roles" id="roles">
      <div className="roles__header">
        <p className="rf-eyebrow" style={{ color: "var(--text-gray)" }}>
          Dos roles · Un sistema
        </p>
        <h2 className="rf-section-title roles__title">Elige tu acceso</h2>
      </div>

      <div className="roles__grid">
        {/* Fighter card */}
        <div className="roles__card roles__card--fighter">
          <span className="roles__tag roles__tag--fighter">Alumnos</span>
          <h3 className="roles__name">
            Fighter<br />Zone
          </h3>
          <p className="roles__desc">
            Registra tu perfil, consulta tus rivales asignados y lleva el
            control de tu historial de combates.
          </p>
          <ul className="roles__features">
            {FIGHTER_FEATURES.map((f) => (
              <li key={f}>
                <span className="roles__check roles__check--fighter">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <a href="#" className="rf-btn-sm rf-btn-sm--fighter">
            Acceder como alumno
          </a>
        </div>

        {/* Referee card */}
        <div className="roles__card roles__card--referee">
          <span className="roles__tag roles__tag--referee">Propietario</span>
          <h3 className="roles__name">
            Manager<br />Panel
          </h3>
          <p className="roles__desc roles__desc--referee">
            Gestiona a tus alumnos y tu escuela de una forma personalizada y eficiente.
          </p>
          <ul className="roles__features">
            {MANAGER_FEATURES.map((f) => (
              <li key={f}>
                <span className="roles__check roles__check--referee">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <a href="#" className="rf-btn-sm rf-btn-sm--referee">
            Acceder como propietario
          </a>
        </div>
      </div>
    </section>
  );
}
