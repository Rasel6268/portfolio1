import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ViewportLottie from "./ViewportLottie";
import { refreshSmoothScroll } from "../utils/scrollHelper";
import {
  FiBriefcase,
  FiCalendar,
  FiExternalLink,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

const Experiences = () => {
  const [expandedExperience, setExpandedExperience] = useState(null);

  const experiences = [
    {
      id: 1,
      title: "Frontend developer",
      company: "Trip Satisfy Ltd.",
      period: "Sept 2023 - Present",
      description: [
        "Developed and maintained scalable web applications using NuxtJs and Node.js",
        "Collaborated with cross-functional teams to deliver high-quality software solutions",
        "Optimized application performance leading to 30% faster load times",
      ],
      skills: ["NuxtJs", "Node.js", "Tailwind", "SSL", "Travel Port Api"],
      link: "https://tripsatisfy.com",
    },
    {
      id: 2,
      title: "Frontend Developer Intern (Collaborative)",
      company: "Qtec IT Solutions · Internship",
      period: "June 15, 2024 - July 25, 2024",
      description: [
        "Collaborated with the frontend team to build travel-related web interfaces",
        "Integrated Travelport API using JSON format for flight search and booking features",
        "Worked with Linux environments for backend support and server handling",
      ],
      skills: ["JavaScript", "Travelport API", "Linux"],
      link: "https://tripsatisfy.com",
    },
    {
      id: 3,
      title: "Self Employed",
      company: "Personal Projects",
      period: "June 2022 - Present",
      description: [
        "Continuous learning and skill development through personal projects",
        "Built portfolio of 05+ applications showcasing various technologies",
        "Contributed to open source projects",
        "Experimented with emerging technologies like API and AI integration",
      ],
      skills: ["React.js", "Nuxt.js", "Node.js", "MongoDB", "Tailwind", "Express"],
      link: "https://github.com/Rasel6268",
    },
  ];

  const toggleExperience = (id) => {
    setExpandedExperience(expandedExperience === id ? null : id);
  };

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
    <section
      id="experience"
      className="relative z-20 border-t my-12 lg:my-24 border-[#25213b] scroll-mt-24"
      aria-label="Work Experience"
    >
      {/* Background effect */}
      <div
        className="w-[220px] h-[220px] rounded-full absolute top-0 left-[42%] -translate-x-1/2 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(167, 139, 250, 0.18) 0%, rgba(167, 139, 250, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Section divider */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
        </div>
      </div>

      {/* Section header */}
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex flex-col items-center">
          <div className="flex items-center">
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
            <motion.span
              initial={{ scale: 0.92, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md mx-3 font-semibold"
            >
              Work Experience
            </motion.span>
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-gray-400 text-center max-w-2xl px-4"
          >
            My professional journey and the companies I've worked with
          </motion.p>
        </div>
      </div>

      <div className="py-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 px-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
        >
          {/* Animation Section */}
          <motion.div
            className="flex justify-center items-center"
            variants={item}
          >
            <div className="w-full h-full">
              <div className="w-[95%] mx-auto">
                <ViewportLottie
                  src="/development.lottie"
                  style={{ width: "100%", maxWidth: "600px", minHeight: "300px" }}
                />
              </div>
            </div>
          </motion.div>

          {/* Experiences List */}
          <motion.div className="flex flex-col gap-6" variants={item}>
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                variants={item}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`border border-[#2a2e5a] transition-[border-color,box-shadow] duration-200 relative bg-[#101123] text-gray-200 rounded-xl overflow-hidden ${expandedExperience === exp.id
                    ? "border-violet-500 shadow-lg shadow-violet-500/10"
                    : "hover:border-violet-400"
                  }`}
              >
                <div className="p-4 sm:p-5 relative">
                  {/* Background blur effect */}
                  <img
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    width="1080"
                    height="200"
                    decoding="async"
                    className="absolute bottom-0 left-0 w-full h-full object-cover opacity-20 -z-10 pointer-events-none"
                    src="/blur-23.svg"
                  />

                  {/* Experience header */}
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="text-violet-500 p-2 bg-[#1a1443] rounded-lg">
                        <FiBriefcase size={24} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-medium uppercase text-white">
                          {exp.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#16f2b3] flex items-center gap-2 mt-0.5">
                          <FiCalendar size={14} aria-hidden="true" />
                          {exp.period}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleExperience(exp.id)}
                      className="text-violet-400 hover:text-violet-300 p-2 rounded-lg hover:bg-[#1a1443] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
                      aria-label={expandedExperience === exp.id ? `Collapse details for ${exp.title}` : `Expand details for ${exp.title}`}
                      aria-expanded={expandedExperience === exp.id}
                    >
                      {expandedExperience === exp.id ? (
                        <FiChevronUp size={20} />
                      ) : (
                        <FiChevronDown size={20} />
                      )}
                    </button>
                  </div>

                  {/* Company name */}
                  <div className="mt-3 ml-12 sm:ml-14">
                    <p className="text-sm sm:text-base font-medium text-gray-300">
                      {exp.company}
                    </p>
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence initial={false}>
                    {expandedExperience === exp.id && (
                      <motion.div
                        key={`exp-details-${exp.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        onAnimationComplete={refreshSmoothScroll}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-4 pt-3 border-t border-[#1e2348]">
                          {/* Description */}
                          <div>
                            <h4 className="text-sm font-semibold text-violet-300 mb-2">
                              Key Responsibilities:
                            </h4>
                            <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-300">
                              {exp.description.map((descItem, i) => (
                                <li key={i}>{descItem}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Skills */}
                          <div>
                            <h4 className="text-sm font-semibold text-violet-300 mb-2">
                              Technologies Used:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2.5 py-1 bg-[#1a1443] text-violet-200 text-xs rounded-md border border-[#2a1a6e]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Link */}
                          <div className="pt-2">
                            <a
                              href={exp.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-sm text-violet-400 hover:text-violet-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
                              aria-label={`Visit ${exp.company} website`}
                            >
                              Visit website <FiExternalLink className="ml-1" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Career Timeline Visualization */}
        <motion.div
          className="mt-16 px-4 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-center text-xl font-bold text-white mb-8">
            Career Timeline
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 h-full w-0.5 bg-gradient-to-b from-violet-500 to-pink-500 -translate-x-1/2 hidden md:block"></div>

            {/* Timeline items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                    }`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  viewport={{ once: true }}
                >
                  <div
                    className={`w-full md:max-w-md p-4 rounded-lg border border-[#2a2e5a] bg-[#101123] ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                      }`}
                  >
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-violet-500 border-2 border-white hidden md:block"
                      style={{
                        left: "50%",
                        transform: "translateX(-50%)",
                      }}
                      aria-hidden="true"
                    ></div>
                    <h4 className="text-lg font-bold text-white">
                      {exp.title}
                    </h4>
                    <p className="text-sm text-[#16f2b3]">{exp.company}</p>
                    <p className="text-xs text-gray-400 mt-1">{exp.period}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experiences;
