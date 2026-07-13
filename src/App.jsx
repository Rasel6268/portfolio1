import "./App.css";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

// Page Components
import Projects from "./pages/Projects";

// Component Imports
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

import Experiences from "./components/Experiences";
import Skills from "./components/Skills";
import Educations from "./components/Educations";
import ProjectProtfolio from "./components/ProjectProtfolio"
import Contact from "./components/Contact";
import ClientTestimonials from "./components/ClientTestimonials";
import TrustedCompanies from "./components/TrustedCompanies.";

function App() {
  return (
    <>
      <div className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
        <Navbar />
        <div>
          <Hero />

          <About />

          <TrustedCompanies />

          <Experiences />

          <Skills />

          <Projects />

          <Educations />

          <ProjectProtfolio />

          <ClientTestimonials />
          <Contact />
        </div>
      </div>
    </>
  );
}

export default App;
