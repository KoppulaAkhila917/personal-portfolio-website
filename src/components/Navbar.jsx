import "./Navbar.css";
import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { profile, resumeViewLink } from "../data/profile";

const links = [
  ["Home", "#home"],
  ["About Me", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={close}>{profile.name}</a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
        {open ? <FaXmark /> : <FaBars />}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={close}>{label}</a>
        ))}
        <a href={resumeViewLink} target="_blank" rel="noreferrer" onClick={close}>Resume</a>
      </nav>
    </header>
  );
}
