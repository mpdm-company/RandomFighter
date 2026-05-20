import "./StatsBar.css";

const STATS = [
  { value: "+500", label: "Peleadores registrados" },
  { value: "+120", label: "Combates organizados"   },
  { value: "+40",  label: "Árbitros certificados"  },
  { value: "12",   label: "Categorías de peso"     },
];

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {STATS.map((s) => (
        <div className="stats-bar__item" key={s.label}>
          <span className="stats-bar__value">{s.value}</span>
          <span className="stats-bar__label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
