import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { FiBriefcase, FiCalendar, FiExternalLink, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const Experiences = () => {
    const [expandedExperience, setExpandedExperience] = useState(null);

    const experiences = [
        {
            id: 1,
            title: "Software Engineer I",
            company: "Teton Private Ltd.",
            period: "Jan 2022 - Present",
            description: [
                "Developed and maintained scalable web applications using React and Node.js",
                "Collaborated with cross-functional teams to deliver high-quality software solutions",
                "Implemented CI/CD pipelines reducing deployment time by 40%",
                "Optimized application performance leading to 30% faster load times"
            ],
            skills: ["React", "Node.js", "TypeScript", "AWS", "MongoDB"],
            link: "https://teton.com"
        },
        {
            id: 2,
            title: "FullStack Developer",
            company: "Fiverr (freelance)",
            period: "Jun 2021 - Jan 2022",
            description: [
                "Built custom web applications for diverse clients across industries",
                "Delivered 15+ projects with 100% client satisfaction",
                "Specialized in MERN stack development",
                "Implemented responsive designs for optimal mobile experience"
            ],
            skills: ["React", "Express", "MongoDB", "Redux", "Firebase"],
            link: "https://fiverr.com"
        },
        {
            id: 3,
            title: "Self Employed",
            company: "Personal Projects",
            period: "Jan 2018 - Present",
            description: [
                "Continuous learning and skill development through personal projects",
                "Built portfolio of 20+ applications showcasing various technologies",
                "Contributed to open source projects",
                "Experimented with emerging technologies like Web3 and AI integration"
            ],
            skills: ["Next.js", "GraphQL", "Docker", "Python", "Blockchain"],
            link: "https://github.com"
        }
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
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div id="experience" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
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
                    <div className="flex items-center">
                        <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                        <motion.span 
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                            className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md mx-3"
                        >
                            Work Experience
                        </motion.span>
                        <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                    </div>
                    <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-4 text-gray-400 text-center max-w-2xl"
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
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {/* Animation Section */}
                    <motion.div 
                        className="flex justify-center items-center"
                        variants={item}
                    >
                        <div className="w-full h-full">
                            <div className="w-[95%]">
                                <DotLottieReact
                                    src="https://lottie.host/0dee8081-f866-4b63-835c-f6ed57bbb1cf/5tYvQe3QjI.lottie"
                                    loop
                                    autoplay
                                    style={{ width: "100%", maxWidth: "600px" }}
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Experiences List */}
                    <motion.div 
                        className="flex flex-col gap-6"
                        variants={item}
                    >
                        {experiences.map((exp) => (
                            <motion.div
                                key={exp.id}
                                variants={item}
                                whileHover={{ y: -5 }}
                                className={`border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl overflow-hidden ${expandedExperience === exp.id ? 'border-violet-500' : 'hover:border-violet-400'}`}
                            >
                                <div className="glows"></div>
                                <div className="p-4 relative">
                                    {/* Background blur effect */}
                                    <img
                                        alt="blur effect"
                                        loading="lazy"
                                        width="1080"
                                        height="200"
                                        decoding="async"
                                        className="absolute bottom-0 left-0 w-full h-full object-cover opacity-20 -z-10"
                                        src="/blur-23.svg"
                                    />

                                    {/* Experience header */}
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-6">
                                            <div className="text-violet-500">
                                                <FiBriefcase size={28} />
                                            </div>
                                            <div>
                                                <p className="text-lg sm:text-xl font-medium uppercase">
                                                    {exp.title}
                                                </p>
                                                <p className="text-sm sm:text-base text-[#16f2b3] flex items-center gap-2">
                                                    <FiCalendar size={14} />
                                                    {exp.period}
                                                </p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => toggleExperience(exp.id)}
                                            className="text-violet-400 hover:text-violet-300 transition-colors"
                                        >
                                            {expandedExperience === exp.id ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                                        </button>
                                    </div>

                                    {/* Company name */}
                                    <div className="mt-3 ml-14">
                                        <p className="text-sm sm:text-base font-medium">
                                            {exp.company}
                                        </p>
                                    </div>

                                    {/* Expanded content */}
                                    {expandedExperience === exp.id && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="mt-4 space-y-4"
                                        >
                                            {/* Description */}
                                            <div>
                                                <h4 className="text-sm font-semibold text-violet-300 mb-2">Key Responsibilities:</h4>
                                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                                    {exp.description.map((item, i) => (
                                                        <li key={i}>{item}</li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Skills */}
                                            <div>
                                                <h4 className="text-sm font-semibold text-violet-300 mb-2">Technologies Used:</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {exp.skills.map((skill, i) => (
                                                        <span 
                                                            key={i}
                                                            className="px-2 py-1 bg-[#1a1443] text-violet-200 text-xs rounded-md"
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
                                                    className="inline-flex items-center text-sm text-violet-400 hover:text-violet-300 transition-colors"
                                                >
                                                    Visit website <FiExternalLink className="ml-1" />
                                                </a>
                                            </div>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Additional timeline visualization */}
                <motion.div 
                    className="mt-16 px-4 max-w-4xl mx-auto"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <h3 className="text-center text-xl font-bold text-white mb-8">Career Timeline</h3>
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-1/2 h-full w-0.5 bg-gradient-to-b from-violet-500 to-pink-500 -translate-x-1/2"></div>
                        
                        {/* Timeline items */}
                        <div className="space-y-8">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={exp.id}
                                    className={`relative flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    viewport={{ once: true }}
                                >
                                    <div className={`w-full max-w-md p-4 rounded-lg border border-[#2a2e5a] bg-[#101123] ${index % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                                        <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-violet-500 border-2 border-white" 
                                            style={{ 
                                                left: index % 2 === 0 ? 'calc(50% - 2px)' : 'calc(50% - 14px)',
                                                transform: index % 2 === 0 ? 'translateX(-50%)' : 'translateX(-50%)'
                                            }}
                                        ></div>
                                        <h4 className="text-lg font-bold text-white">{exp.title}</h4>
                                        <p className="text-sm text-[#16f2b3]">{exp.company}</p>
                                        <p className="text-xs text-gray-400 mt-1">{exp.period}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Experiences;