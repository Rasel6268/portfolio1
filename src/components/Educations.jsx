import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { FiBook, FiAward, FiChevronDown, FiChevronUp, FiExternalLink } from 'react-icons/fi';

const Educations = () => {
    const [expandedEducation, setExpandedEducation] = useState(null);

    const educations = [
        {
            id: 1,
            degree: "Bachelor of Science in Computer Science",
            institution: "University of Dhaka",
            period: "2018 - 2022",
            description: [
                "Specialized in Software Engineering and Data Structures",
                "Graduated with Honors (CGPA: 3.8/4.0)",
                "Thesis: 'Optimizing React Performance with Concurrent Rendering'",
                "Coursework: Algorithms, Database Systems, Web Development"
            ],
            achievements: [
                "Dean's List for 6 consecutive semesters",
                "Winner of University Hackathon 2021",
                "Published research paper on AI in Web Development"
            ],
            link: "https://du.ac.bd"
        },
        {
            id: 2,
            degree: "Higher Secondary Certificate",
            institution: "Notre Dame College, Dhaka",
            period: "2015 - 2017",
            description: [
                "Science Division with focus on Mathematics and Physics",
                "GPA: 5.0/5.0 in Higher Secondary Certificate Examination",
                "Active participant in science fairs and programming contests"
            ],
            achievements: [
                "National Mathematics Olympiad Finalist",
                "College Science Fair Winner",
                "Programming Club President"
            ],
            link: "https://notredamecollege-dhaka.com"
        },
        {
            id: 3,
            degree: "Secondary School Certificate",
            institution: "Motijheel Model High School",
            period: "2010 - 2015",
            description: [
                "Science Division with distinction",
                "GPA: 5.0/5.0 in Secondary School Certificate Examination",
                "Early interest in computer programming developed"
            ],
            achievements: [
                "Top 0.1% in National Board Examination",
                "School Computer Club Founder",
                "Inter-school Programming Competition Winner"
            ],
            link: "https://mmhs.edu.bd"
        }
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
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div id="education" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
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
                            Education
                        </motion.span>
                        <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                    </div>
                    <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-4 text-gray-400 text-center max-w-2xl"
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

                    {/* Education List */}
                    <motion.div 
                        className="flex flex-col gap-6"
                        variants={item}
                    >
                        {educations.map((edu) => (
                            <motion.div
                                key={edu.id}
                                variants={item}
                                whileHover={{ y: -5 }}
                                className={`border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl overflow-hidden ${expandedEducation === edu.id ? 'border-violet-500' : 'hover:border-violet-400'}`}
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

                                    {/* Education header */}
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-6">
                                            <div className="text-violet-500">
                                                <FiBook size={28} />
                                            </div>
                                            <div>
                                                <p className="text-lg sm:text-xl font-medium">
                                                    {edu.degree}
                                                </p>
                                                <p className="text-sm sm:text-base text-[#16f2b3]">
                                                    {edu.institution}
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    {edu.period}
                                                </p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => toggleEducation(edu.id)}
                                            className="text-violet-400 hover:text-violet-300 transition-colors"
                                        >
                                            {expandedEducation === edu.id ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                                        </button>
                                    </div>

                                    {/* Expanded content */}
                                    {expandedEducation === edu.id && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="mt-4 space-y-4"
                                        >
                                            {/* Description */}
                                            <div>
                                                <h4 className="text-sm font-semibold text-violet-300 mb-2">Details:</h4>
                                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                                    {edu.description.map((item, i) => (
                                                        <li key={i}>{item}</li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Achievements */}
                                            <div>
                                                <h4 className="text-sm font-semibold text-violet-300 mb-2 flex items-center gap-2">
                                                    <FiAward /> Achievements:
                                                </h4>
                                                <ul className="list-disc pl-5 space-y-1 text-sm">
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
                                                    className="inline-flex items-center text-sm text-violet-400 hover:text-violet-300 transition-colors"
                                                >
                                                    Visit institution <FiExternalLink className="ml-1" />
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
                    <h3 className="text-center text-xl font-bold text-white mb-8">Education Timeline</h3>
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-1/2 h-full w-0.5 bg-gradient-to-b from-violet-500 to-pink-500 -translate-x-1/2"></div>
                        
                        {/* Timeline items */}
                        <div className="space-y-8">
                            {educations.map((edu, index) => (
                                <motion.div
                                    key={edu.id}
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
                                        <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                                        <p className="text-sm text-[#16f2b3]">{edu.institution}</p>
                                        <p className="text-xs text-gray-400 mt-1">{edu.period}</p>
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

export default Educations;