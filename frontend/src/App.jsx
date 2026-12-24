import { resume } from "./data/resume.js";
import Header from "./components/Header.jsx";
import Summary from "./components/Summary.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="container">
      <Header header={resume.header} />
      <main>
        <Summary text={resume.summary} />
        <Projects projects={resume.projects} />
        <Skills skills={resume.skills} />
        <Education education={resume.education} />
      </main>
      <Footer name={resume.header.name} />
    </div>
  );
}

export default App;
