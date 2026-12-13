import "./GitHubStats.css";
import { useEffect, useState } from "react";
import { profile } from "../../data/profile";

export default function GitHubStats() {
  const [user, setUser] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`https://api.github.com/users/${profile.github}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setUser)
      .catch(() => setFailed(true));
  }, []);

  const stats = [
    ["Public repositories", user?.public_repos],
    ["Followers", user?.followers],
    ["Following", user?.following],
  ];

  return (
    <section id="github" className="section tinted">
      <div className="container">
        <h2>GitHub Activity</h2>
      {failed ? (
        <p>GitHub stats could not load right now. Please refresh in a while.</p>
      ) : (
        <ul className="stats">
          {stats.map(([label, value]) => (
            <li key={label}><strong>{value ?? "..."}</strong>{label}</li>
          ))}
        </ul>
      )}
      <h3>Contribution calendar</h3>
      <div className="calendar">
        <img src={`https://ghchart.rshah.org/0f766e/${profile.github}`} alt="GitHub contribution calendar" />
      </div>
      </div>
    </section>
  );
}
