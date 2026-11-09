import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experiences from "./components/Experiences";
import Skills from "./components/Skills";
import Projects from "./pages/Projects";
import Educations from "./components/Educations";
import ProjectPortfolio from "./components/ProjectProtfolio";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  // Handle in-page smooth scrolling when opening or navigating via hash URLs
  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  return (
    <div className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Experiences />
        <Skills />
        <Projects />
        <Educations />
        <ProjectPortfolio />
        <Blog />
        <Contact />
      </main>
      <ScrollToTop />
    </div>
  );
}

export default App;
