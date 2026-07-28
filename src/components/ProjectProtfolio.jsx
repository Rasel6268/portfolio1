import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FiActivity,
  FiClock,
  FiCheckCircle,
  FiExternalLink,
  FiGithub,
} from "react-icons/fi";
import { motion } from "framer-motion";

const ProjectPortfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [projectPro, setProjectPro] = useState([]);
  const [loader, setLoader] = useState(true);
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    setLoader(true);
    axios
      .get("http://localhost:3000/all-project")
      .then((res) => {
        // Sort projects by completion percentage (completed first, then by progress)
        const sortedProjects = res.data.sort((a, b) => {
          if (a.status === "Completed" && b.status !== "Completed") return -1;
          if (a.status !== "Completed" && b.status === "Completed") return 1;
          if (a.status === "In Progress" && b.status === "In Progress") {
            return (
              parseInt(b.completionPercentage) -
              parseInt(a.completionPercentage)
            );
          }
          return new Date(b.createdDate) - new Date(a.createdDate);
        });
        setProjectPro(sortedProjects);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err.message);
        // Fallback to sample projects if API fails
        setProjectPro([
          {
            id: 1,
            projectHeader: "Raipur Club - Community Management Platform",
            projectDetails:
              "A full-stack community management platform featuring member registration, digital membership cards, event management, donation system, administrative dashboard, and responsive design for seamless user experience.",
            technologies: [
              "Next.js",
              "React",
              "Node.js",
              "Express.js",
              "MongoDB",
              "Authentication",
              "Tailwind CSS",
              "Cloudinary",
            ],
            projectType: "Full Stack",
            imageUrl:
              "https://res.cloudinary.com/doumlnejx/image/upload/v1785243832/Screenshot_2026-07-28_175128_pdmabo.png",
            liveDemoUrl: "https://www.raipurclub.com",
            githubRepo: "https://github.com/yourusername/raipurclub",
            status: "In Progress",
            completionPercentage: "30%",
            createdDate: new Date().toISOString(),
          },
          {
            id: 2,
            projectHeader:
              "Discount Store BD - E-commerce Platform",
            projectDetails:
              "A modern full-stack e-commerce platform for premium leather products, fashion accessories, and lifestyle items. The application features user authentication, product catalog, category management, shopping cart, wishlist, secure checkout, discount campaigns, order tracking, responsive design, and an advanced admin dashboard for inventory and order management.",
            technologies: [
              "Next.js",
              "React",
              "Node.js",
              "Express.js",
              "MongoDB",
              "Firebase Authentication",
              "Tailwind CSS",
              "TanStack Query",
              "Cloudinary",
              "JWT",
            ],
            projectType: "Full Stack",
            imageUrl: "https://res.cloudinary.com/doumlnejx/image/upload/v1785244323/Screenshot_2026-07-28_191045_nyjtlv.png",
            liveDemoUrl: "https://discountstorebd.com/",
            githubRepo: "https://github.com/yourusername/discountstorebd",
            status: "Completed",
            completionPercentage: "100%",
            createdDate: new Date().toISOString(),
          },
          {
            id: 3,
            projectHeader: "Doctor Appointment",
            projectDetails:
              "Through this website user can application for his appointment to the doctor",
            technologies: ["HTML", "CSS", "JavaScript"],
            projectType: "Frontend",
            imageUrl: "https://i.ibb.co/PvMcLJCW/Screenshot-26.png",
            liveDemoUrl: "https://doctorconnectappoint.netlify.app",
            githubRepo: "https://github.com/you/portfolio",
            status: "Completed",
            completionPercentage: "100%",
            createdDate: new Date().toISOString(),
          },
          {
            id: 4,
            projectHeader: "Task Manager API",
            projectDetails:
              "A RESTful API for managing tasks with user authentication and CRUD operations.",
            technologies: ["Node.js", "Express", "MongoDB"],
            projectType: "Backend",
            imageUrl:
              "https://images.unsplash.com/photo-1581090700227-1e8e1f7f7b1e",
            liveDemoUrl: "",
            githubRepo: "https://github.com/you/task-manager-api",
            status: "Completed",
            completionPercentage: "100%",
            createdDate: new Date().toISOString(),
          },
          {
            id: 5,
            projectHeader: "Weather App",
            projectDetails:
              "A frontend app that shows real-time weather using a public weather API.",
            technologies: ["React", "Tailwind", "Axios"],
            projectType: "Frontend",
            imageUrl:
              "https://images.unsplash.com/photo-1501973801540-537f08ccae7b",
            liveDemoUrl: "https://weatherapp.example.com",
            githubRepo: "https://github.com/you/weather-app",
            status: "Completed",
            completionPercentage: "100%",
            createdDate: new Date().toISOString(),
          },
        ]);
      })
      .finally(() => {
        setLoader(false);
      });
  }, []);

  const getStatusStyles = (status) => {
    switch (status) {
      case "Active":
        return {
          bg: "bg-blue-100",
          text: "text-blue-800",
          icon: <FiActivity className="mr-1" />,
        };
      case "In Progress":
        return {
          bg: "bg-yellow-100",
          text: "text-yellow-800",
          icon: <FiClock className="mr-1" />,
        };
      case "Completed":
        return {
          bg: "bg-green-100",
          text: "text-green-800",
          icon: <FiCheckCircle className="mr-1" />,
        };
      default:
        return { bg: "bg-gray-100", text: "text-gray-800", icon: null };
    }
  };

  const categories = [
    "All",
    ...new Set(projectPro.map((project) => project.projectType)),
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projectPro
      : projectPro.filter((project) => project.projectType === activeFilter);

  // Animation variants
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
    <div
      id="projects"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      {/* Background effect */}
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20"></div>

      {/* Section divider */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
        </div>
      </div>

      {/* Section header */}
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center flex-wrap px-4">
            <span className="hidden sm:inline-block flex-grow max-w-[100px] h-[2px] bg-[#1a1443]"></span>

            <motion.span
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-[#1a1443] text-white text-base sm:text-lg md:text-xl font-semibold py-1 px-4 sm:px-6 rounded-md mx-2 my-2 text-center"
            >
              Project Portfolio
            </motion.span>

            <span className="hidden sm:inline-block flex-grow max-w-[100px] h-[2px] bg-[#1a1443]"></span>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-400 text-center max-w-2xl"
          >
            A collection of my recent work demonstrating my skills and passion.
          </motion.p>
        </div>
      </div>

      {/* Filter buttons with motion */}
      <motion.div
        className="flex flex-wrap justify-center gap-3 mb-8 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === category
                ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg"
                : "bg-[#1a1443] text-gray-300 hover:bg-[#25213b]"
            }`}
          >
            {category}
          </motion.button>
        ))}
      </motion.div>

      {/* Loading state */}
      {loader && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500"></div>
        </div>
      )}

      {/* Projects grid */}
      {!loader && (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10 px-4"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {filteredProjects.map((project) => {
            const statusStyles = getStatusStyles(project.status);

            return (
              <motion.div
                key={project.id}
                variants={item}
                whileHover={{ y: -5 }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-300 bg-[#1b203e] rounded-lg relative group overflow-hidden shadow-lg"
              >
                {/* Image with overlay */}
                <div className="h-44 lg:h-52 w-full cursor-pointer overflow-hidden relative">
                  <img
                    src={project.imageUrl}
                    alt={project.projectHeader}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4`}
                  >
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-white font-bold text-lg">
                        {project.projectHeader}
                      </h3>
                      <p className="text-gray-300 text-sm line-clamp-2">
                        {project.projectDetails}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-white truncate">
                      {project.projectHeader}
                    </h3>
                    <span
                      className={`flex items-center text-xs px-2 py-1 rounded-full ${statusStyles.bg} ${statusStyles.text} whitespace-nowrap`}
                    >
                      {statusStyles.icon}
                      {project.status}
                      {project.completionPercentage &&
                        ` (${project.completionPercentage})`}
                    </span>
                  </div>

                  <p className="text-gray-400 mb-4 line-clamp-2">
                    {project.projectDetails}
                  </p>

                  {project.status === "In Progress" &&
                    project.completionPercentage && (
                      <div className="mb-4">
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-pink-500 to-violet-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: project.completionPercentage }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                          Completion: {project.completionPercentage}
                        </p>
                      </div>
                    )}

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-[#25213b] text-violet-200 text-xs font-medium rounded hover:bg-[#2d2847] transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1 rounded bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-2 text-center text-xs font-medium text-white hover:shadow-lg transition-all"
                      >
                        <FiExternalLink /> Demo
                      </a>
                    )}
                    {project.githubRepo && (
                      <a
                        href={project.githubRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1 rounded bg-[#25213b] px-3 py-2 text-center text-xs font-medium text-white hover:bg-[#2d2847] transition-colors"
                      >
                        <FiGithub /> Code
                      </a>
                    )}
                  </div>
                </div>

                {/* Date badge */}
                <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {new Date(project.createdDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Empty state */}
      {!loader && filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-gray-400">No projects found in this category.</p>
        </motion.div>
      )}

      {/* View more button */}
      {filteredProjects.length > 0 && (
        <motion.div
          className="flex justify-center mt-8 lg:mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <a
            className="flex items-center gap-1 hover:gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-center text-sm font-medium text-white hover:shadow-lg transition-all"
            href="#"
          >
            <span>View More Projects</span>
            <FiExternalLink />
          </a>
        </motion.div>
      )}
    </div>
  );
};

export default ProjectPortfolio;
