import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./sections/Home/Home";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import GitHubStats from "./sections/GitHubStats/GitHubStats";
import Contact from "./sections/Contact/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
