import "./Skills.css";
import { techSkills, tools } from "../../data/skills";

const groups = [
  { heading: "Tech skills", items: techSkills },
  { heading: "Tools", items: tools },
];

export default function Skills() {
  return (
    <section id="skills" className="section tinted">
      <div className="container">
        <h2>Skills and Tools</h2>
        {groups.map((group) => (
          <div key={group.heading}>
            <h3>{group.heading}</h3>
            <ul className="skill-grid">
              {group.items.map(({ name, icon: Icon, color }) => (
                <li key={name}>
                  <Icon style={{ color }} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
