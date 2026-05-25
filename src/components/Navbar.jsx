import { useState, useEffect } from "react";
import { logoSrc } from "../assets/logo";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__brand">
        <img src={logoSrc} alt="Random Fighters logo" className="navbar__logo" />
        <div className="navbar__wordmark">
          Random<span>Fighter</span>
        </div>
      </div>

      <ul className="navbar__links">
        <li><a href="#about">Sistema</a></li>
        <li><a href="#how">Cómo funciona</a></li>
        <li><a href="#roles">Acceso</a></li>
        <li><a href="#plans">Planes</a></li>
      </ul>
    </nav>
  );
}
