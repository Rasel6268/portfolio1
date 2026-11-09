import React from "react";
import ProjectCard from "../components/ProjectCard/ProjectCard";

const Projects = () => {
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
      title: "GreenStoreBD - Full Stack eCommerce Platform",
      tools: [
        "Next.js",
        "React Query",
        "Tailwind CSS",
        "Firebase Authentication",
        "MongoDB",
        "Axios",
        "Express.js",
        "Node.js",
        "Cloudinary",
        "SSLCommerz",
        "Nginx",
        "PM2",
      ],
      role: "Full Stack Developer",
      description:
        "GreenStoreBD is a full-featured eCommerce platform designed for both wholesale and retail customers in Bangladesh. The platform enables users to browse and purchase products imported directly from China with a smooth and secure shopping experience. I developed the frontend using Next.js with Turbopack for high performance and SEO optimization, while the backend was built with Node.js and Express.js."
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
        <section id="projects" className="relative z-30 my-12 lg:my-24 scroll-mt-24" aria-label="Featured Projects">
          <div className="sticky top-10 z-20">
            <div className="w-[80px] h-[80px] bg-violet-100 rounded-full absolute -top-3 left-0 translate-x-1/2 filter blur-3xl opacity-30 pointer-events-none"></div>

              {/* Section title */}
              <div className="flex items-center justify-start relative">
                <span className="bg-[#1a1443] absolute left-0 w-fit text-white px-5 py-3 text-xl rounded-md font-semibold border border-[#2a2e5a]">
                  PROJECTS
                </span>
                <span className="w-full h-[2px] bg-[#1a1443]"></span>
              </div>
            </div>

            {/* Projects list with smooth native stacking cards */}
            <div className="pt-24 pb-12">
              <div className="flex flex-col gap-8 max-w-2xl mx-auto">
                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    className="box-border w-full flex items-center sticky justify-center rounded transition-all duration-300"
                    style={{
                      top: `calc(6.5rem + ${index * 1.25}rem)`,
                      zIndex: index + 10,
                    }}
                  >
                    <ProjectCard project={project} />
                  </div>
                  ))}
              </div>
            </div>
    </section>
  );
};

export default Projects;
