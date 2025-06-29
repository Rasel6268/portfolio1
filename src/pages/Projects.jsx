import React, { useEffect, useRef } from "react";

import { useScroll } from "framer-motion";
import Lenis from "@studio-freight/lenis";
import ProjectCard from "../components/ProjectCard/ProjectCard";

const Projects = () => {
  const container = useRef(null);
  const lenisRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "Travelport-Powered Travel Booking Web Application",
      tools: [
        "Nuxt.js",
        "CSS",
        "JavaScript",
        "Node.js",
        "Travelport API (NDC)",
        "Axios",
        "Vue Router",
        "Git",
      ],
      role: "Frontend Developer",
      description:
        "I worked on a Travelport-integrated travel booking web application using Nuxt.js. My role focused on improving the user experience by developing new features such as dynamic search filtering, responsive layouts, and seamless booking workflows. I also contributed to integrating Travelport's NDC API to fetch real-time flight data and present it in a user-friendly interface. Collaborated closely with backend developers to ensure API integration and performance optimization.",
    },

    {
      id: 2,
      title: "E-Commerce Web App for Book Selling",
      tools: [
        "React",
        "Tailwind CSS",
        "Google Maps",
        "React Router",
        "Firebase Authentication",
        "MongoDB",
        "Axios",
        "Express.js",
        "Node.js",
      ],
      role: "Full Stack Developer",
      description:
        "I designed and developed a full-stack e-commerce web application for a book marketplace. The platform allows users to register, log in with Firebase Authentication, browse books, and list their own books for sale. I implemented a dynamic location-based system using Google Maps, and users can search for books based on location. The backend was built with Node.js and Express, and MongoDB was used to store product and user data. The app features secure route protection, responsive UI with Tailwind CSS, and real-time data updates.",
    },

    {
      id: 3,
      title: "NGO Website for SITE Foundation",
      tools: [
        "React",
        "Tailwind CSS",
        "React Router",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Axios",
        "JWT",
      ],
      role: "Full Stack Developer",
      description:
        "I developed a complete web application for the Science & Information Technology Foundation (SITE Foundation), a non-profit organization. The site includes dynamic content management, event announcements, member registration, and blog/article posting features. I built the frontend using React and Tailwind CSS, and handled routing with React Router. The backend was developed using Node.js, Express.js, and MongoDB, with JWT for authentication. Media uploads are handled via Cloudinary, and contact forms are powered by Nodemailer for direct communication.",
    },

    {
      id: 4,
      title: "IT Firm Website Development",
      tools: [
        "React",
        "Tailwind CSS",
        "React Router",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Cloudinary",
        "Nodemailer",
        "Axios",
      ],
      role: "Full Stack Developer",
      description:
        "I designed and developed a dynamic website for an IT firm to showcase its services, projects, and client testimonials. The frontend was built using React, Tailwind CSS, and React Router for smooth navigation. The backend, powered by Node.js and Express, handled user authentication, contact form submissions, and admin content management. MongoDB was used for storing data, and JWT ensured secure authentication. Cloudinary managed image uploads, and Nodemailer enabled email functionality. The site was built with responsiveness and SEO optimization in mind.",
    },
  ];

  return (
    <div id="projects" className="relative z-50 my-12 lg:my-24">
      <div className="sticky top-10">
        <div className="w-[80px] h-[80px] bg-violet-100 rounded-full absolute -top-3 left-0 translate-x-1/2 filter blur-3xl opacity-30"></div>

        {/* Section title */}
        <div className="flex items-center justify-start relative">
          <span className="bg-[#1a1443] absolute left-0 w-fit text-white px-5 py-3 text-xl rounded-md">
            PROJECTS
          </span>
          <span className="w-full h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {/* Projects list */}
      <div className="pt-24">
        <div className="flex flex-col gap-6" ref={container}>
          {projects.map((project, index) => (
            <div className="box-border  mx-auto max-w-2xl flex items-center sticky top-0 justify-center rounded  transition-all duration-[0.5s]">
              <ProjectCard
                key={project.id}
                project={project}
                progress={scrollYProgress}
                range={[index * 0.25, 1]}
                targetScale={1 - (projects.length - index) * 0.05}
                role={project.role}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
