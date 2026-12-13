import "./Home.css";
import { profile, resumeViewLink } from "../../data/profile";

export default function Home() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="hello">Hello, I am</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="intro">{profile.intro}</p>
          <div className="actions">
            <a className="button primary" href={resumeViewLink} target="_blank" rel="noreferrer">View Resume</a>
            <a className="button" href={profile.resumeFile} download>Download Resume</a>
          </div>
        </div>
        <img className="avatar" src={profile.avatar} alt={`Avatar of ${profile.name}`} />
      </div>
    </section>
  );
}
