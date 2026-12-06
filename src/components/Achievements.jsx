import { useState } from "react";
import { achievements } from "../data.js";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "current", label: "Lead Engineer" },
  { id: "previous", label: "Principal Software Engineer" },
];

export default function Achievements() {
  const [filter, setFilter] = useState("all");
  const visible = achievements.filter((item) => filter === "all" || item.era === filter);

  return (
    <section id="achievements">
      <div className="section-head">
        <h2>Achievements</h2>
        <div className="filters" role="group" aria-label="Filter achievements by role">
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`filter${filter === id ? " active" : ""}`}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid">
        {visible.map((item) => (
          <article className="card achievement" key={item.title}>
            <span className="period">{item.period}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
