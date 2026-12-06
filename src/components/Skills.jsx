import { skillGroups } from "../data.js";

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.label}>
            <h3>{group.label}</h3>
            <ul className="skills">
              {group.items.map((skill) => (
                <li className="skill" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
