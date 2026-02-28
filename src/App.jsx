import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GetInTouch from "./components/GetInTouch";  // 👈 جديد
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-[#0b001a] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GetInTouch />
      <Contact />
    </div>
  );
}

export default App;