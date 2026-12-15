import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ViewportLottie from "./ViewportLottie";
import { refreshSmoothScroll } from "../utils/scrollHelper";
import {
  FiBook,
  FiAward,
  FiChevronDown,
  FiChevronUp,
  FiExternalLink,
} from "react-icons/fi";

const Educations = () => {
  const [expandedEducation, setExpandedEducation] = useState(null);

  const educations = [
    {
      id: 1,
      degree: "Bachelor of Social Science (Social Work)",
      institution: "Jagannath University",
      period: "2024 - Present",
      description: [
        "Pursuing undergraduate studies in Social Work with a strong interest in technology",
        "Self-learned programming alongside academic curriculum",
        "Engaged in software projects and web development training",
        "Participated in workshops on digital literacy and ICT in social development",
      ],
      achievements: [
        "Active member of university tech clubs and social initiatives",
        "Runner-up in inter-university coding bootcamp",
        "Volunteered for community-based tech literacy campaigns",
      ],
      link: "https://www.jnu.ac.bd",
    },
    {
      id: 2,
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Haidergonj Model College, Raipur",
      period: "2021 - 2023",
      description: [
        "Business Studies group with focus on Accounting, Management, and Finance",
        "GPA: 4.67/5.0 in Higher Secondary Certificate Examination",
        "Engaged in extracurricular activities including business quizzes and debate competitions",
      ],
      achievements: [
        "1st Place in Inter-College Business Quiz Competition",
        "Lead Organizer of College Commerce Club Events",
        "Awarded for Outstanding Academic Performance in Business Studies",
      ],
      link: "https://www.facebook.com/profile.php?id=61561215908152",
    },
    {
      id: 3,
      degree: "Secondary School Certificate (SSC)",
      institution: "Char Bangshi S.M. Azizia High School",
      period: "2019 - 2021",
      description: [
        "Business Studies group with a focus on Accounting, Finance, and Economics",
        "Developed early interest in computers and digital skills during school years",
        "Participated in school-level business and technology fairs",
        "Active member of the school debating team",
      ],
      achievements: [
        "President of School Business Club",
        "Best Presentation Award at District Business & Technology Fair",
      ],
      link: "https://mmhs.edu.bd",
    },
  ];

  const toggleEducation = (id) => {
    setExpandedEducation(expandedEducation === id ? null : id);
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
      id="education"
      className="relative z-20 border-t my-12 lg:my-24 border-[#25213b] scroll-mt-24"
      aria-label="Education"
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
              Education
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
            My academic journey and qualifications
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

          {/* Education List */}
          <motion.div className="flex flex-col gap-6" variants={item}>
            {educations.map((edu) => (
              <motion.div
                key={edu.id}
                variants={item}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`border border-[#2a2e5a] transition-[border-color,box-shadow] duration-200 relative bg-[#101123] text-gray-200 rounded-xl overflow-hidden ${expandedEducation === edu.id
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

                  {/* Education header */}
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="text-violet-500 p-2 bg-[#1a1443] rounded-lg">
                        <FiBook size={24} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-medium text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-sm sm:text-base text-[#16f2b3] mt-0.5">
                          {edu.institution}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {edu.period}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleEducation(edu.id)}
                      className="text-violet-400 hover:text-violet-300 p-2 rounded-lg hover:bg-[#1a1443] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
                      aria-label={expandedEducation === edu.id ? `Collapse details for ${edu.degree}` : `Expand details for ${edu.degree}`}
                      aria-expanded={expandedEducation === edu.id}
                    >
                      {expandedEducation === edu.id ? (
                        <FiChevronUp size={20} />
                      ) : (
                        <FiChevronDown size={20} />
                      )}
                    </button>
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence initial={false}>
                    {expandedEducation === edu.id && (
                      <motion.div
                        key={`edu-details-${edu.id}`}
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
                              Details:
                            </h4>
                            <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-300">
                              {edu.description.map((descItem, i) => (
                                <li key={i}>{descItem}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Achievements */}
                          <div>
                            <h4 className="text-sm font-semibold text-violet-300 mb-2 flex items-center gap-2">
                              <FiAward aria-hidden="true" /> Achievements:
                            </h4>
                            <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-300">
                              {edu.achievements.map((achievement, i) => (
                                <li key={i}>{achievement}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Link */}
                          <div className="pt-2">
                            <a
                              href={edu.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-sm text-violet-400 hover:text-violet-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
                              aria-label={`Visit ${edu.institution} website`}
                            >
                              Visit institution <FiExternalLink className="ml-1" aria-hidden="true" />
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

        {/* Education Timeline */}
        <motion.div
          className="mt-16 px-4 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-center text-xl font-bold text-white mb-8">
            Education Timeline
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 h-full w-0.5 bg-gradient-to-b from-violet-500 to-pink-500 -translate-x-1/2 hidden md:block"></div>

            {/* Timeline items */}
            <div className="space-y-8">
              {educations.map((edu, index) => (
                <motion.div
                  key={edu.id}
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
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-[#16f2b3]">{edu.institution}</p>
                    <p className="text-xs text-gray-400 mt-1">{edu.period}</p>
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

export default Educations;
