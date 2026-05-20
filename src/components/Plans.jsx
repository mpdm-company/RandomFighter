import { useState } from "react";
import "./Plans.css";

const PERIODS = [
  { key: "monthly",  label: "Mensual" },
  { key: "biannual", label: "Semestral" },
  { key: "annual",   label: "Anual" },
];

// En qué períodos el plan anual está bloqueado
const ANNUAL_LOCKED_IN = ["monthly", "biannual"];

const plans = [
  {
    id: "basic",
    icon: "",
    name: "Básico",
    description: "Ideal para empezar y explorar las funciones esenciales.",
    pricing: {
      monthly:  { amount: "$XX", period: "/ mes" },
      biannual: { amount: "$XX", period: "/ semestre" },
      annual:   { amount: "$XX", period: "/ año" },
    },
    features: [
      { label: "Característica incluida 1", available: true },
      { label: "Característica incluida 2", available: true },
      { label: "Característica incluida 3", available: true },
      { label: "No disponible en básico",   available: false },
      { label: "No disponible en básico",   available: false },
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
      monthly:  { amount: "$XX", period: "/ mes" },
      biannual: { amount: "$XX", period: "/ semestre" },
      annual:   { amount: "$XX", period: "/ año" },
    },
    features: [
      { label: "Todo lo del plan básico", available: true },
      { label: "Característica pro 1",   available: true },
      { label: "Característica pro 2",   available: true },
      { label: "Característica pro 3",   available: true },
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
      monthly:  { amount: "A consultar", period: null },
      biannual: { amount: "A consultar", period: null },
      annual:   { amount: "A consultar", period: null },
    },
    features: [
      { label: "Todo lo del plan profesional", available: true },
      { label: "Integración personalizada",    available: true },
      { label: "Soporte dedicado 24/7",        available: true },
      { label: "SLA garantizado",              available: true },
      { label: "Funciones a medida",           available: true },
    ],
    cta: "Contactar ventas",
    featured: false,
    annualOnly: true,
  },
];

export default function Plans() {
  const [activePeriod, setActivePeriod] = useState("monthly");

  return (
    <section className="plans-section">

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
              onClick={() => setActivePeriod(p.key)}
              aria-pressed={activePeriod === p.key}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="plans-grid">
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
                  <p className="plan-lock-text">Disponible solo en plan anual</p>
                </div>
              )}

              {plan.badge && <span className="plan-badge">{plan.badge}</span>}

              <div className="plan-icon">{plan.icon}</div>
              <h3 className="plan-name">{plan.name}</h3>
              <p className="plan-description">{plan.description}</p>

              <div className="plan-price">
                <span className="plan-price__amount">{amount}</span>
                {period && (
                  <span className="plan-price__period">{period}</span>
                )}
              </div>

              <hr className="plan-divider" />

              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className={`plan-feature ${!feature.available ? "plan-feature--disabled" : ""}`}
                  >
                    <span className="plan-feature__icon">
                      {feature.available ? "✓" : "✗"}
                    </span>
                    {feature.label}
                  </li>
                ))}
              </ul>

              <button
                className={`plan-cta ${plan.featured ? "plan-cta--primary" : ""}`}
                disabled={isLocked}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}