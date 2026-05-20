import { logoSrc } from "../assets/logo";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" />
      <div className="hero__line" />

      <div className="hero__content">
        <img src={logoSrc} alt="Random Fighters" className="hero__logo" />

        <span className="hero__badge">
          Registro &amp; Matchmaking de Peleadores
        </span>

        <h1 className="hero__title">
          <span className="hero__title--red">Random</span>
          Fighters
        </h1>

        <p className="hero__sub">
          El sistema integral para organizar torneos, administrar gimnasios y conectar luchadores en un solo lugar.
        </p>

        <div className="hero__cta">
          <a href="#roles" className="rf-btn rf-btn--fighter">
            Soy Peleador
          </a>
          <a href="#roles" className="rf-btn rf-btn--referee">
            Soy Manager
          </a>
        </div>
      </div>
    </section>
  );
}
