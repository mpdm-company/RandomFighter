import "./About.css";

const FEATURES = [
  "Registro de perfil completo con historial de combates",
  "Emparejamiento automático por categoría y experiencia",
  "Panel exclusivo para propietarios de escuelas",
  "Transparencia total en el proceso de selección",
];

export default function About() {
  return (
    <section className="about" id="about">
      {/* Text column */}
      <div className="about__text">
        <p className="rf-eyebrow">El sistema</p>
        <h2 className="rf-section-title">
          Organización Completa para el deporte de impacto
        </h2>
        <p className="rf-body-text">
          Random Fighters centraliza el registro de practicantes y la gestión de tu gimnasio
          para facilitar la organización de eventos de combate, manejo de mensualidades y pagos automáticos.
        </p>

        <ul className="about__features">
          {FEATURES.map((f) => (
            <li key={f}>
              <span className="about__dot" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Image column */}
      <div className="about__visual">
        <img
          src="/src/assets/imgs/peleador_T.png"
          alt="Peleador en posición de combate"
          className="about__fighter-img"
        />
      </div>
    </section>
  );
}