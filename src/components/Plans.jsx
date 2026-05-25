import { useState, useRef } from "react";
import "./Plans.css";

const PERIODS = [
  { key: "monthly",  label: "Mensual" },
  { key: "biannual", label: "Semestral" },
  { key: "annual",   label: "Anual" },
];

const PERIOD_ORDER = { monthly: 0, biannual: 1, annual: 2 };

const ANNUAL_LOCKED_IN = ["monthly"];

const plans = [
  {
    id: "basic",
    icon: "",
    name: "Básico",
    description: "Ideal para empezar y explorar las funciones esenciales.",
    pricing: {
      monthly:  { amount: "$39.900 + Iva", period: "/ mes" },
      biannual: { amount: "$203.490 + IVA", period: "/ semestre" },
      annual:   { amount: "$382.900 + IVA", period: "/ año" },
    },
    features: [
      { label: "Alumnos hasta 120", available: true },
      { label: "Clases mensuales limitadas", available: true },
      { label: "Pasarela de pago estándar", available: true },
      { label: "Registro de matrícula manual",   available: true },
      { label: "Cobros de membresía",   available: false },
      { label: "Gestión de instructores",   available: false },
      { label: "Notificaciones globales a alumnos",   available: false },
      { label: "Gestión de torneos",   available: false },
      { label: "Personalización de plataforma",   available: false },
    ],
    cta: "Comenzar",
    featured: false,
  },
  {
    id: "pro",
    icon: "",
    name: "Profesional",
    description: "Para equipos que necesitan más potencia y herramientas avanzadas.",
    pricing: {
      monthly:  { amount: "$69.900 + IVA", period: "/ mes" },
      biannual: { amount: "$356.900 + IVA", period: "/ semestre" },
      annual:   { amount: "$671.900+ IVA", period: "/ año" },
    },
    features: [
      { label: "Todo lo del plan básico", available: true },
      { label: "Alumnos hasta 250",   available: true },
      { label: "Gestión de instructores",   available: true },
      { label: "Clases mensuales Ilimitadas",   available: true },
      { label: "Pasarela de pago propia",   available: true },
      { label: "Cobros de membresía",   available: true },
      { label: "Notificaciones globales a alumnos",   available: true },
      { label: "Gestión de torneos",   available: true },
      { label: "Personalización de plataforma",   available: true },
      { label: "Sedes maximo 3",   available: false },
      { label: "No disponible en pro",   available: false },
    ],
    cta: "Elegir profesional",
    featured: true,
    badge: "Más popular",
  },
  {
    id: "custom",
    icon: "",
    name: "Personalizado",
    description: "Solución a medida para empresas con necesidades específicas.",
    pricing: {
      monthly:  { amount: "No aplica", period: null },
      biannual: { amount: "1.121.949 + IVA", period: null },
      annual:   { amount: "2.111.900 + IVA", period: null },
    },
    features: [
      { label: "Todo lo del plan profesional", available: true },
      { label: "Total de Alumnos Ilimitado",   available: true },
      { label: "Integración personalizada",    available: true },
      { label: "Soporte dedicado 24/7",        available: true },
      { label: "SLA garantizado",              available: true },
      { label: "Funciones a medida",           available: true },
      { label: "Sedes Ilimitadas",   available: true },
      
    ],
    cta: "Contactar ventas",
    featured: false,
    annualOnly: true,
  },
];

export default function Plans() {
  const [activePeriod, setActivePeriod] = useState("monthly");
  const [animClass, setAnimClass]       = useState("");
  const [activeCard, setActiveCard]     = useState(0);
  const prevPeriodRef                   = useRef("monthly");

  // Touch tracking
  const touchStartX = useRef(null);

  const handlePeriodChange = (newPeriod) => {
    if (newPeriod === activePeriod) return;

    const direction =
      PERIOD_ORDER[newPeriod] > PERIOD_ORDER[prevPeriodRef.current]
        ? "slide-left"
        : "slide-right";

    setAnimClass("");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        prevPeriodRef.current = newPeriod;
        setActivePeriod(newPeriod);
        setAnimClass(direction);
      });
    });
  };

  const goToCard = (index) => {
    setActiveCard(Math.max(0, Math.min(plans.length - 1, index)));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) {
      delta > 0 ? goToCard(activeCard + 1) : goToCard(activeCard - 1);
    }
    touchStartX.current = null;
  };

  return (
    <section className="plans-section" id="plans">

      <div className="plans-header">
        <h2 className="rf-section-title plans-title">Elige tu plan</h2>
        <p className="plans-subtitle">
          Encuentra el plan que mejor se adapta a tus necesidades.
        </p>

        <div className="plans-toggle" role="group" aria-label="Período de facturación">
          {PERIODS.map((p) => (
            <button
              key={p.key}
              className={`plans-toggle__btn ${activePeriod === p.key ? "plans-toggle__btn--active" : ""}`}
              onClick={() => handlePeriodChange(p.key)}
              aria-pressed={activePeriod === p.key}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop grid */}
      <div className={`plans-grid ${animClass}`}>
        {plans.map((plan) => {
          const isLocked = plan.annualOnly && ANNUAL_LOCKED_IN.includes(activePeriod);
          const { amount, period } = plan.pricing[activePeriod];
          return (
            <div
              key={plan.id}
              className={`plan-card ${plan.featured ? "plan-card--featured" : ""} ${isLocked ? "plan-card--locked" : ""}`}
            >
              {isLocked && (
                <div className="plan-lock-overlay">
                  <span className="plan-lock-icon">🔒</span>
                  <p className="plan-lock-text">No disponible en plan Mensual</p>
                </div>
              )}
              {plan.badge && <span className="plan-badge">{plan.badge}</span>}
              <div className="plan-icon">{plan.icon}</div>
              <h3 className="plan-name">{plan.name}</h3>
              <p className="plan-description">{plan.description}</p>
              <div className="plan-price">
                <span className="plan-price__amount">{amount}</span>
                {period && <span className="plan-price__period">{period}</span>}
              </div>
              <hr className="plan-divider" />
              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <li key={i} className={`plan-feature ${!feature.available ? "plan-feature--disabled" : ""}`}>
                    <span className="plan-feature__icon">{feature.available ? "✓" : "✗"}</span>
                    {feature.label}
                  </li>
                ))}
              </ul>
              <button className={`plan-cta ${plan.featured ? "plan-cta--primary" : ""}`} disabled={isLocked}>
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>

      {/* Mobile carousel */}
      <div className="plans-carousel">
        <div
          className="plans-carousel__track"
          style={{ transform: `translateX(calc(-${activeCard * 100}% - ${activeCard * 1}rem))` }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {plans.map((plan) => {
            const isLocked = plan.annualOnly && ANNUAL_LOCKED_IN.includes(activePeriod);
            const { amount, period } = plan.pricing[activePeriod];
            return (
              <div
                key={plan.id}
                className={`plan-card plan-card--carousel ${plan.featured ? "plan-card--featured" : ""} ${isLocked ? "plan-card--locked" : ""}`}
              >
                {isLocked && (
                  <div className="plan-lock-overlay">
                    <span className="plan-lock-icon">🔒</span>
                    <p className="plan-lock-text">Disponible solo en plan anual</p>
                  </div>
                )}
                {plan.badge && <span className="plan-badge">{plan.badge}</span>}
                <div className="plan-icon">{plan.icon}</div>
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="plan-price">
                  <span className="plan-price__amount">{amount}</span>
                  {period && <span className="plan-price__period">{period}</span>}
                </div>
                <hr className="plan-divider" />
                <ul className="plan-features">
                  {plan.features.map((feature, i) => (
                    <li key={i} className={`plan-feature ${!feature.available ? "plan-feature--disabled" : ""}`}>
                      <span className="plan-feature__icon">{feature.available ? "✓" : "✗"}</span>
                      {feature.label}
                    </li>
                  ))}
                </ul>
                <button className={`plan-cta ${plan.featured ? "plan-cta--primary" : ""}`} disabled={isLocked}>
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Dot indicators */}
        <div className="plans-carousel__dots">
          {plans.map((_, i) => (
            <button
              key={i}
              className={`plans-carousel__dot ${i === activeCard ? "plans-carousel__dot--active" : ""}`}
              onClick={() => goToCard(i)}
              aria-label={`Ver plan ${plans[i].name}`}
            />
          ))}
        </div>
      </div>

    </section>
  );
}