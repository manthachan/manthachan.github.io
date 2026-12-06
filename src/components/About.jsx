import { profile } from "../data.js";

export default function About() {
  return (
    <section id="about">
      <div className="about">
        <div className="card">
          <h3>About</h3>
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="card">
          <h3>Focus areas</h3>
          <ul>
            {profile.focusAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
