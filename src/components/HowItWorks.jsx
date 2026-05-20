import "./HowItWorks.css";

const STEPS = [
  {
    number: "01",
    title: "Registro",
    desc: "El propietario crea su perfil indicando la disciplina, dirección y horarios.",
  },
  {
    number: "02",
    title: "Inscripción",
    desc: "Los alumnos tendrán acceso a la información pública de los gimnasios para poder inscribirse a ellos.",
  },
  {
    number: "03",
    title: "Gestión",
    desc: "El propietario admite y gestiona a sus alumnos para recibir los pagos de forma automatizada.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how" id="how">
      <p className="rf-eyebrow how__eyebrow">Proceso</p>
      <h2 className="rf-section-title how__title">Cómo funciona</h2>

      <div className="how__steps">
        {STEPS.map((s) => (
          <div className="how__step" key={s.number}>
            <span className="how__step-number">{s.number}</span>
            <div className="how__step-title">{s.title}</div>
            <p className="how__step-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
