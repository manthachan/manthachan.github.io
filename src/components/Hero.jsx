import { profile } from "../data.js";

export default function Hero() {
  return (
    <header className="hero">
      <h1>{profile.name}</h1>
      <p className="role">{profile.role}</p>
      <ul className="badges">
        {profile.badges.map((badge) => (
          <li className="badge" key={badge}>
            {badge}
          </li>
        ))}
      </ul>
    </header>
  );
}
