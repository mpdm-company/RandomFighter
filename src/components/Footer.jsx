import { logoSrc } from "../assets/logo";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">

        {/* Brand column */}
        <div className="footer__brand-col">
          <div className="footer__brand">
            <img src={logoSrc} alt="RF" className="footer__logo" />
            <div className="footer__wordmark">
              Random<span>Fighter</span>
            </div>
          </div>
          <p className="footer__tagline">
            El sistema integral para organizar torneos, administrar gimnasios y conectar luchadores.
          </p>
          <a
            href="https://www.instagram.com/randomfightermanager?igsh=MXV0MnMwZnR1bTU1bg=="
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="Instagram RandomFighterManager"
          >
            <svg className="footer__social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
            @RandomFighterManager
          </a>
        </div>

        {/* Contact column */}
      <div className="footer__contact-col">
          <h4 className="footer__col-title">Contacto</h4>
          <ul className="footer__contact-list">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .99h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              <a href="tel:+56981872697">+56 9 8187 2697</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <a href="mailto:soporte@mpdm.cl">soporte@mpdm.cl</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <a href="mailto:contacto@mpdm.cl">contacto@mpdm.cl</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <a
                href="https://maps.google.com/?q=La+Capitanía+80,+oficina+108,+Las+Condes,+Santiago,+Chile"
                target="_blank"
                rel="noopener noreferrer"
              >
                La Capitanía #80, of 108<br />Las Condes, Santiago
              </a>
            </li>
          </ul>
        </div>
 
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <p className="footer__copy">
          © {year} Random Fighters · Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}