import { logoSrc } from "../assets/logo";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__brand">
        <img src={logoSrc} alt="RF" className="footer__logo" />
        <div className="footer__wordmark">
          Random <span>Fighters</span>
        </div>
      </div>
      <p className="footer__copy">
        © {year} Random Fighters · Todos los derechos reservados
      </p>
    </footer>
  );
}
