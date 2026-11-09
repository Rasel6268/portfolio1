import React, { useEffect, useState, useRef } from "react";
import {
  FiActivity,
  FiClock,
  FiCheckCircle,
  FiExternalLink,
  FiGithub,
  FiLock,
  FiAward,
  FiTrendingUp,
  FiStar,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api/api";

const SAMPLE_PROJECTS = [
  {
    id: 1,
    projectHeader: "GreenStoreBD - Full Stack eCommerce Platform",
    projectDetails:
      "GreenStoreBD is a production-ready full-stack eCommerce platform designed for wholesale and retail shopping in Bangladesh. It allows users to browse, search, and purchase products imported directly from China with a seamless and secure experience. The application features Firebase Authentication for user management, dynamic product and category handling, a fully functional shopping cart, and SSLCommerz payment integration (sandbox). Built with performance and SEO in mind, the frontend uses Next.js with optimized rendering, while the backend is powered by Express.js and MongoDB. The platform is fully responsive and deployed on a VPS using Nginx and PM2 for scalability and reliability.",
    technologies: [
      "Next.js",
      "React Query",
      "Tailwind CSS",
      "Firebase Authentication",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Axios",
      "Cloudinary",
      "SSLCommerz",
      "Nginx",
      "PM2",
    ],
    projectType: "Full Stack",
    imageUrl:
      "https://i.ibb.co.com/k2PdY2B9/Screenshot-2026-03-26-190722.png",
    liveDemoUrl: "https://www.greenstorebd.com",
    githubRepo: "https://github.com/Rasel6268/greenMart",
    status: "Completed",
    completionPercentage: "100%",
    keyFeatures: [
      "User authentication with Firebase",
      "Dynamic product and category management",
      "Shopping cart and checkout system",
      "SSLCommerz payment integration (sandbox)",
      "SEO optimization with metadata and structured data",
      "Responsive UI for all devices",
      "Cloudinary media upload system",
      "Secure backend API with Express.js",
    ],
    challenges: [
      "Integrating SSLCommerz payment gateway",
      "Managing secure authentication with Firebase and protected routes",
      "Optimizing performance and SEO in Next.js",
      "Handling large product datasets efficiently",
    ],
    createdDate: new Date().toISOString(),
  },
  {
    id: 2,
    projectHeader: "GoSahabi - Travel Booking Platform",
    projectDetails:
      "GoSahabi is a comprehensive full-stack travel booking platform built with Nuxt.js that enables users to search and book flights, hotels, and tour packages globally. The platform integrates with the Travelport API (UAPI JSON) to provide real-time flight availability, pricing, and booking functionality. It also supports B2B operations, allowing registered agents to book flights using their credit balance. The system is designed for scalability, performance, and seamless user experience across devices.",
    technologies: [
      "Nuxt.js",
      "Node.js",
      "Express.js",
      "Travelport API (UAPI JSON)",
      "MongoDB",
      "Axios",
      "Tailwind CSS",
    ],
    isPrivetRepo: true,
    projectType: "Full Stack",
    imageUrl: "https://i.ibb.co.com/RGwKGHVS/Screenshot-2026-03-26-193415.png",
    liveDemoUrl: "https://tripsatisfy.com",
    githubRepo: "https://github.com/qtecsolution/GoSahabi-nuxt",
    status: "Completed",
    completionPercentage: "100%",
    keyFeatures: [
      "Flight search and booking via Travelport API",
      "Hotel search and reservation system",
      "Tour package discovery and booking",
      "B2B credit-based flight booking system",
      "Real-time pricing and availability",
      "Responsive and SEO-friendly frontend with Nuxt.js",
      "Secure backend APIs with Express.js",
    ],
    challenges: [
      "Integrating Travelport UAPI JSON with complex workflows",
      "Handling flight booking lifecycle (search → price → booking → ticketing)",
      "Managing B2B credit system and transaction logic",
      "Ensuring API reliability and error handling",
      "Optimizing performance for large travel data responses",
    ],
    createdDate: new Date().toISOString(),
  },
  {
    id: 3,
    projectHeader: "Doctor Appointment System",
    projectDetails:
      "A comprehensive healthcare appointment booking system that allows patients to schedule appointments with doctors, view available time slots, and receive reminders. Features include doctor profiles, patient management, and automated notifications.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    projectType: "Full Stack",
    imageUrl: "https://i.ibb.co/PvMcLJCW/Screenshot-26.png",
    liveDemoUrl: "https://doctorconnectappoint.netlify.app",
    githubRepo: "https://github.com/Rasel6268/doctor-appointment",
    status: "Completed",
    completionPercentage: "100%",
    createdDate: new Date().toISOString(),
  },
  {
    id: 4,
    projectHeader: "Task Manager API",
    projectDetails:
      "A robust RESTful API for managing tasks with user authentication, role-based access control, and comprehensive CRUD operations. Features include JWT authentication, task filtering, and real-time updates.",
    technologies: ["Node.js", "Express", "MongoDB", "JWT", "Redis"],
    projectType: "Backend",
    imageUrl:
      "https://images.unsplash.com/photo-1581090700227-1e8e1f7f7b1e?auto=format&fit=crop&w=800&q=80",
    liveDemoUrl: "",
    githubRepo: "https://github.com/Rasel6268/task-manager-api",
    status: "Completed",
    completionPercentage: "100%",
    createdDate: new Date().toISOString(),
  },
  {
    id: 5,
    projectHeader: "Weather Forecast App",
    projectDetails:
      "A modern weather application that provides real-time weather data, 7-day forecasts, and interactive maps. Features include location detection, temperature conversion, and beautiful weather animations.",
    technologies: ["React", "Tailwind CSS", "Axios", "OpenWeatherMap API", "Chart.js"],
    projectType: "Frontend",
    imageUrl:
      "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=800&q=80",
    liveDemoUrl: "https://weatherapp.example.com",
    githubRepo: "https://github.com/Rasel6268/weather-app",
    status: "In Progress",
    completionPercentage: "75%",
    createdDate: new Date().toISOString(),
  },
  {
    id: 6,
    projectHeader: "AI Content Generator",
    projectDetails:
      "An innovative content generation platform powered by AI that helps creators generate blog posts, social media content, and marketing copy. Features multiple templates and customization options.",
    technologies: ["Python", "FastAPI", "OpenAI API", "React", "PostgreSQL"],
    projectType: "Full Stack",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    liveDemoUrl: "",
    githubRepo: "https://github.com/Rasel6268/ai-content-generator",
    status: "In Progress",
    completionPercentage: "45%",
    isPrivetRepo: true,
    createdDate: new Date().toISOString(),
  },
];

const ProjectPortfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [projectPro, setProjectPro] = useState(SAMPLE_PROJECTS);
  const [loader, setLoader] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [showPrivateTooltip, setShowPrivateTooltip] = useState(null);
  const tooltipTimeoutRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    api
      .get("/all-project")
      .then((res) => {
        if (isMounted && Array.isArray(res.data) && res.data.length > 0) {
          const sortedProjects = res.data.sort((a, b) => {
            if (a.status === "Completed" && b.status !== "Completed") return -1;
            if (a.status !== "Completed" && b.status === "Completed") return 1;
            if (a.status === "In Progress" && b.status === "In Progress") {
              return (
                parseInt(b.completionPercentage || 0) -
                parseInt(a.completionPercentage || 0)
              );
            }
            return new Date(b.createdDate || 0) - new Date(a.createdDate || 0);
          });
          setProjectPro(sortedProjects);
        }
      })
      .catch(() => {
          // Fallback silently to sample projects in production/offline
        })
      .finally(() => {
        if (isMounted) setLoader(false);
      });

    return () => {
      isMounted = false;
      if (tooltipTimeoutRef.current) {
        clearTimeout(tooltipTimeoutRef.current);
      }
    };
  }, []);

  const getStatusStyles = (status) => {
    switch (status) {
      case "Active":
        return {
          bg: "bg-blue-500/10",
          text: "text-blue-400",
          icon: <FiActivity className="mr-1" aria-hidden="true" />,
          border: "border-blue-500/20",
        };
      case "In Progress":
        return {
          bg: "bg-yellow-500/10",
          text: "text-yellow-400",
          icon: <FiClock className="mr-1" aria-hidden="true" />,
          border: "border-yellow-500/20",
        };
      case "Completed":
        return {
          bg: "bg-green-500/10",
          text: "text-green-400",
          icon: <FiCheckCircle className="mr-1" aria-hidden="true" />,
          border: "border-green-500/20",
        };
      default:
        return { bg: "bg-gray-500/10", text: "text-gray-400", icon: null, border: "border-gray-500/20" };
    }
  };

  const categories = [
    "All",
    ...new Set(projectPro.map((project) => project.projectType).filter(Boolean)),
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projectPro
      : projectPro.filter((project) => project.projectType === activeFilter);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="portfolio"
      className="relative z-40 border-t my-12 lg:my-24 border-[#25213b] bg-gradient-to-b from-transparent to-[#0a0a1a] scroll-mt-20"
      aria-label="Project Portfolio Gallery"
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute w-[300px] h-[300px] bg-violet-600/20 rounded-full top-20 left-1/4 filter blur-3xl animate-pulse"></div>
        <div className="absolute w-[400px] h-[400px] bg-pink-600/20 rounded-full bottom-20 right-1/4 filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center flex-wrap px-4">
            <span className="hidden sm:inline-block flex-grow max-w-[100px] h-[2px] bg-gradient-to-r from-transparent to-[#1a1443]"></span>
            
            <motion.span
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-gradient-to-r from-[#1a1443] to-[#2a1f5a] text-white text-base sm:text-lg md:text-xl font-semibold py-2 px-6 sm:px-8 rounded-full mx-2 my-2 text-center shadow-lg border border-violet-500/30"
            >
              ✨ Project Portfolio ✨
            </motion.span>
            
            <span className="hidden sm:inline-block flex-grow max-w-[100px] h-[2px] bg-gradient-to-l from-transparent to-[#1a1443]"></span>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-400 text-center max-w-2xl px-4"
          >
            A collection of my recent work demonstrating my skills, creativity, and passion for building exceptional digital experiences.
          </motion.p>
        </div>
      </div>

      <motion.div
        className="flex flex-wrap justify-center gap-3 mb-8 px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter(category)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
              activeFilter === category
                ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg shadow-violet-500/25"
                : "bg-[#1a1443] text-gray-300 hover:bg-[#25213b] hover:shadow-md"
            }`}
          >
            {category}
          </motion.button>
        ))}
      </motion.div>

      {loader && (
        <div className="flex justify-center items-center h-64" role="status" aria-label="Loading projects">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-violet-500"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      )}

      {!loader && (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 max-w-7xl mx-auto"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => {
              const statusStyles = getStatusStyles(project.status);
              const isPrivate = project.isPrivetRepo === true;
              
              return (
                <motion.div
                  key={project.id || project._id}
                  variants={item}
                  layout
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  onMouseEnter={() => setHoveredProject(project.id || project._id)}
                  onMouseLeave={() => {
                    setHoveredProject(null);
                    setShowPrivateTooltip(null);
                  }}
                  className="relative bg-gradient-to-br from-[#1b203e] to-[#14182f] rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-[#2a2a4a] hover:border-violet-500/50 group flex flex-col justify-between"
                >
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-violet-600/5 to-pink-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" aria-hidden="true"></div>
                  
                  <div>
                    <div className="h-48 lg:h-56 w-full overflow-hidden relative bg-[#10132b]">
                      <img
                        src={project.imageUrl}
                        alt={`${project.projectHeader} screenshot`}
                        loading="lazy"
                        width={400}
                        height={240}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/section.svg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                        <div className="translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                          <h3 className="text-white font-bold text-base line-clamp-2">
                            {project.projectHeader}
                          </h3>
                          <p className="text-gray-300 text-sm line-clamp-2 mt-1">
                            {project.projectDetails}
                          </p>
                        </div>
                      </div>
                      
                      {/* Status badge overlay */}
                      <div className="absolute top-3 left-3">
                        <span
                          className={`flex items-center text-xs px-2.5 py-1 rounded-full backdrop-blur-md ${statusStyles.bg} ${statusStyles.text} border ${statusStyles.border}`}
                        >
                          {statusStyles.icon}
                          {project.status}
                          {project.completionPercentage && project.status === "In Progress" && 
                            ` • ${project.completionPercentage}`
                          }
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="text-xl font-bold text-white line-clamp-1 flex-1">
                          {project.projectHeader}
                        </h3>
                        {isPrivate && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="relative"
                            onMouseEnter={() => setShowPrivateTooltip(project.id)}
                            onMouseLeave={() => setShowPrivateTooltip(null)}
                          >
                            <div
                              className="bg-yellow-500/20 text-yellow-400 p-1.5 rounded-full border border-yellow-500/30"
                              title="Private Repository"
                              aria-label="Private Repository"
                            >
                              <FiLock size={14} aria-hidden="true" />
                            </div>
                            {showPrivateTooltip === project.id && (
                              <motion.div
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="absolute right-0 mt-2 px-3 py-1.5 bg-gray-900 text-yellow-400 text-xs rounded-lg whitespace-nowrap z-20 shadow-lg border border-yellow-500/30"
                              >
                                🔒 Private Repository (Company Project)
                              </motion.div>
                            )}
                          </motion.div>
                        )}
                      </div>

            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {project.projectDetails}
            </p>

            {project.status === "In Progress" && project.completionPercentage && (
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Progress</span>
                  <span>{project.completionPercentage}</span>
                </div>
                  <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                              initial={{ width: 0 }}
                animate={{ width: project.completionPercentage }}
                transition={{ duration: 1, delay: 0.2 }}
                className="bg-gradient-to-r from-pink-500 to-violet-600 h-2 rounded-full"
                            ></motion.div>
                          </div>
        </div>
      )}

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 4).map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-[#25213b] text-violet-300 text-xs font-medium rounded-md hover:bg-[#2d2847] transition-colors cursor-default"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-1 bg-[#25213b] text-gray-400 text-xs font-medium rounded-md">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <div className="flex gap-2">
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-2 text-center text-xs font-semibold text-white hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300 transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                          aria-label={`Open live demo of ${project.projectHeader}`}
                        >
                          <FiExternalLink aria-hidden="true" /> Live Demo
                        </a>
                      ) : null}
                      {project.githubRepo && (
                        <div className="relative flex-1">
                          <a
                            href={!isPrivate ? project.githubRepo : "#"}
                            onClick={(e) => {
                              if (isPrivate) {
                                e.preventDefault();
                                setShowPrivateTooltip(project.id);
                                if (tooltipTimeoutRef.current) clearTimeout(tooltipTimeoutRef.current);
                                tooltipTimeoutRef.current = setTimeout(() => setShowPrivateTooltip(null), 2500);
                              }
                            }}
                            className={`w-full flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-center text-xs font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                              isPrivate
                                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                                : "bg-[#25213b] text-white hover:bg-[#2d2847] hover:shadow-md"
                            }`}
                            aria-label={isPrivate ? "Private repository" : `View code for ${project.projectHeader} on GitHub`}
                          >
                            <FiGithub aria-hidden="true" /> {isPrivate ? "Private" : "View Code"}
                          </a>
                          {isPrivate && hoveredProject === (project.id || project._id) && (
                            <motion.div
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="absolute -top-12 left-1/2 transform -translate-x-1/2 px-3 py-2 bg-gray-900 text-yellow-400 text-xs rounded-lg whitespace-nowrap z-20 shadow-xl border border-yellow-500/30"
                            >
                              🔒 This is a private repository under company policy
                            </motion.div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none" aria-hidden="true">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-violet-500/20 to-transparent transform rotate-45 translate-x-8 -translate-y-8"></div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {!loader && filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="inline-block p-4 bg-[#1a1443] rounded-full mb-4">
            <FiTrendingUp className="text-violet-400 text-3xl" />
          </div>
          <p className="text-gray-400">No projects found in this category.</p>
        </motion.div>
      )}

      {/* Stats section */}
      {!loader && projectPro.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 mt-12 pt-6 border-t border-[#25213b]"
        >
          <div className="flex items-center gap-2 px-4 py-2 bg-[#1a1443] rounded-full border border-[#2a2e5a]">
            <FiAward className="text-violet-400" aria-hidden="true" />
            <span className="text-white text-sm">Total Projects: {projectPro.length}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-[#1a1443] rounded-full border border-[#2a2e5a]">
            <FiCheckCircle className="text-green-400" aria-hidden="true" />
            <span className="text-white text-sm">
              Completed: {projectPro.filter(p => p.status === "Completed").length}
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-[#1a1443] rounded-full border border-[#2a2e5a]">
            <FiStar className="text-yellow-400" aria-hidden="true" />
            <span className="text-white text-sm">
              In Progress: {projectPro.filter(p => p.status === "In Progress").length}
            </span>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default ProjectPortfolio;
