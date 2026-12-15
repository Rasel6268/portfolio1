import React, { useRef } from "react";
import { useScroll } from "framer-motion";
import ProjectCard from "../components/ProjectCard/ProjectCard";

const FEATURED_PROJECTS = [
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
      "GreenStoreBD is a full-featured eCommerce platform designed for both wholesale and retail customers in Bangladesh. The platform enables users to browse and purchase products imported directly from China with a smooth and secure shopping experience. I developed the frontend using Next.js with Turbopack for high performance and SEO optimization, while the backend was built with Node.js and Express.js.",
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

const Projects = () => {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      className="relative z-20 my-12 lg:my-24 scroll-mt-24"
      aria-label="Featured Projects"
    >
      {/* Sticky section header safely offset below the z-[60] Navbar */}
      <div className="sticky top-[4.5rem] z-10 py-3">
        <div
          className="w-[140px] h-[140px] rounded-full absolute -top-6 left-0 pointer-events-none opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.45) 0%, rgba(139, 92, 246, 0) 70%)",
          }}
          aria-hidden="true"
        />

        <div className="flex items-center justify-start relative">
          <span className="bg-[#1a1443] relative z-10 w-fit text-white px-5 py-3 text-xl font-semibold rounded-md border border-[#2a1a6e] shadow-lg">
            PROJECTS
          </span>
          <span className="flex-1 h-[2px] bg-[#1a1443]" />
        </div>
      </div>

      {/* Stacked sticky project cards */}
      <div className="pt-12 pb-8">
        <div className="relative flex flex-col gap-10 lg:gap-14" ref={container}>
          {FEATURED_PROJECTS.map((project, index) => {
            const targetScale = 1 - (FEATURED_PROJECTS.length - 1 - index) * 0.04;
            const rangeStart = index / FEATURED_PROJECTS.length;

            return (
              <div
                key={project.id}
                className="box-border mx-auto w-full max-w-2xl sticky flex items-center justify-center"
                style={{
                  top: `calc(8.75rem + ${index * 20}px)`,
                  zIndex: index + 1,
                }}
              >
                <ProjectCard
                  project={project}
                  progress={scrollYProgress}
                  range={[rangeStart, 1]}
                  targetScale={targetScale}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
