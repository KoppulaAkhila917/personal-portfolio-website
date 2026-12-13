import "./Projects.css";
import { useState } from "react";
import { projects } from "../../data/projects";

// Shows "soon" until a link is added in data/projects.js
function LinkButton({ href, label, primary }) {
  if (!href) return <span className="button disabled">{label} soon</span>;

  return (
    <a className={primary ? "button primary" : "button"} href={href} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="project-grid">
          {visible.map(({ title, cover, description, stack, github, live }) => (
            <article className="card" key={title}>
              <img src={cover} alt={`${title} cover`} />
              <div className="card-body">
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="tags">
                  {stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="actions">
                  <LinkButton href={github} label="GitHub" />
                  <LinkButton href={live} label="Live Demo" primary />
                </div>
              </div>
            </article>
          ))}
        </div>
        {projects.length > 3 && (
          <button className="button more" onClick={() => setShowAll(!showAll)}>
            {showAll ? "View less" : "View more"}
          </button>
        )}
      </div>
    </section>
  );
}
