import "./App.css";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";


import Projects from "./pages/Projects";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";

import Hero from "./components/Hero";
import About from "./components/About";
import Experiences from "./components/Experiences";
import ProjectProtfolio from "./components/ProjectProtfolio";
import Educations from "./components/Educations";
import Skills from "./components/Skills";


function App() {

 

  return (
    <>
      <div className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
        <Navbar></Navbar>
        <div>
          <Hero></Hero>
          <About></About>
           <Experiences></Experiences>
           <Skills></Skills>
          <Projects></Projects> 
          <Educations></Educations>
          <ProjectProtfolio></ProjectProtfolio>
          <Blog></Blog>
          <Contact></Contact>
          </div>
      </div>
    </>
  );
}

export default App;
