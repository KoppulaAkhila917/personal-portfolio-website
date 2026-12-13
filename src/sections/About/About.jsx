import "./About.css";
import { FaGraduationCap, FaSchool } from "react-icons/fa6";
import { education } from "../../data/education";
import { highlights } from "../../data/about";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2>About Me</h2>

        <div className="about-grid">
          <div>
            <p className="about-text">
              I like turning ideas into simple, useful web pages. I am building my skills
              in React.js and want to grow with a team that ships real products.
            </p>
            <ul className="highlights">
              {highlights.map(({ title, text }) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="education-title">Education</h3>
            <ol className="timeline">
              {education.map((item, index) => {
                // the first item is the latest one (college), the rest are earlier studies
                const Icon = index === 0 ? FaGraduationCap : FaSchool;

                return (
                  <li key={item.years}>
                    <span className="timeline-icon"><Icon aria-hidden="true" /></span>
                    <div className="education-card">
                      <span className="years">{item.years}</span>
                      <h4>{item.course}</h4>
                      <p>{item.place}</p>
                      <strong className="score">{item.score}</strong>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}