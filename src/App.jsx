import React, { useEffect } from "react";
import { useLocation } from "react-router";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experiences from "./components/Experiences";
import Skills from "./components/Skills";
import Projects from "./pages/Projects";
import Educations from "./components/Educations";
import ProjectPortfolio from "./components/ProjectProtfolio";
import Contact from "./components/Contact";
import ScrollToTop from "./components/ScrollToTop";
import useSmoothScroll from "./hooks/useSmoothScroll";
import { scrollToSection, scrollToTop } from "./utils/scrollHelper";

function App() {
  const location = useLocation();

  // Initialize single app-wide Lenis smooth-scroll controller
  useSmoothScroll();

  // Handle in-page smooth scrolling for hash URLs and top reset on SPA navigation
  useEffect(() => {
    const hash = location.hash || window.location.hash;
    if (hash) {
      const targetId = hash.replace("#", "");
      const rafId = requestAnimationFrame(() => {
        scrollToSection(targetId, 16, { updateHash: false });
      });
      return () => cancelAnimationFrame(rafId);
    }

    if (location.key !== "default") {
      scrollToTop({ immediate: true });
    }
    return undefined;
  }, [location.hash, location.key]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative text-white">
        <Navbar />
        <main
          id="main-content"
          className="relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem]"
        >
          <Hero />
          <About />
          <Experiences />
          <Skills />
          <Projects />
          <Educations />
          <ProjectPortfolio />
          <Contact />
        </main>
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
