import { skills } from "../data.js";

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul className="skills">
        {skills.map((skill) => (
          <li className="skill" key={skill}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
