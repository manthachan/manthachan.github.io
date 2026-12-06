import { experience } from "../data.js";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <div className="card">
        <ol className="timeline">
          {experience.map((job) => (
            <li className="job" key={job.title}>
              <h3>{job.title}</h3>
              <div className="meta">
                {job.period}
                {job.location ? ` · ${job.location}` : ""}
              </div>
              {job.bullets.length > 0 && (
                <ul className="job-bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
