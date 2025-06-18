import React from 'react';
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import { Tooltip } from 'react-tooltip';

const Skills = () => {
    const skills = [
        {
            id: 'html',
            name: "HTML",
            icon: "/1175208.webp",
            experience: "4+ years",
            description: "Semantic HTML5 markup, accessibility best practices"
        },
        {
            id: 'css',
            name: "CSS",
            icon: "/CSS3_logo.svg.png",
            experience: "4+ years",
            description: "Modern CSS, Flexbox, Grid, animations and responsive design"
        },
        {
            id: 'javascript',
            name: "JavaScript",
            icon: "/javascript-logo-javascript-icon-transparent-free-png.webp",
            experience: "3+ years",
            description: "ES6+, DOM manipulation, async programming, APIs"
        },
        {
            id: 'react',
            name: "React",
            icon: "/React.webp",
            experience: "3+ years",
            description: "Hooks, Context API, React Router, performance optimization"
        },
        {
            id: 'nuxt',
            name: "Nuxt.js",
            icon: "/NuxtJs.svg",
            experience: "2 years",
            description: "SSR, static site generation, Vue ecosystem"
        },
        {
            id: 'tailwind',
            name: "Tailwind",
            icon: "/Tailwind.png",
            experience: "2 years",
            description: "Utility-first CSS, responsive design, custom configurations"
        },
        {
            id: 'mongodb',
            name: "MongoDB",
            icon: "/mongodb.webp",
            experience: "2 years",
            description: "NoSQL databases, Mongoose ODM, aggregation pipelines"
        },
        {
            id: 'mysql',
            name: "MySQL",
            icon: "/mysql.png",
            experience: "1 year",
            description: "Relational databases, SQL queries, schema design"
        },
        {
            id: 'git',
            name: "Git",
            icon: "/Git.png",
            experience: "3+ years",
            description: "Version control, GitHub/GitLab, collaborative workflows"
        },
        {
            id: 'figma',
            name: "Figma",
            icon: "/figma.webp",
            experience: "2 years",
            description: "UI/UX design, prototyping, design systems"
        },
        {
            id: 'firebase',
            name: "Firebase",
            icon: "/firebase.png",
            experience: "1 year",
            description: "Authentication, Firestore, Cloud Functions"
        },
    ];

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
        <div
            id="skills"
            className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
        >
            <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20"></div>

            <div className="flex justify-center -translate-y-[1px]">
                <div className="w-3/4">
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
                </div>
            </div>

            <div className="flex justify-center my-5 lg:py-8">
                <div className="flex items-center">
                    <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                    <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
                        Skills
                    </span>
                    <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                </div>
            </div>

            <motion.div
                className="w-full my-12 overflow-hidden"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={container}
            >
                <Marquee speed={50} pauseOnHover gradient={false}>
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            className="w-36 min-w-fit h-fit flex flex-col items-center justify-center transition-all duration-500 m-3 sm:m-5 rounded-lg group relative"
                            whileHover={{ scale: 1.15 }}
                            variants={item}
                            data-tooltip-id={skill.id}
                            data-tooltip-content={`${skill.name}\n${skill.experience}\n${skill.description}`}
                            data-tooltip-place="bottom"
                        >
                            <motion.div
                                className="h-full w-full rounded-lg border border-[#1f223c] bg-[#11152c] shadow-none shadow-gray-50 group-hover:border-violet-500 transition-all duration-500"
                                whileHover={{ boxShadow: "0 0 15px rgba(139, 92, 246, 0.5)" }}
                            >
                                <div className="flex -translate-y-[1px] justify-center">
                                    <div className="w-3/4">
                                        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center justify-center gap-3 p-6 relative">
                                    <motion.div
                                        className="h-8 sm:h-10"
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        <img
                                            alt={skill.name}
                                            loading="lazy"
                                            width={40}
                                            height={40}
                                            className="h-full w-auto rounded-lg"
                                            src={skill.icon}
                                        />
                                    </motion.div>
                                    <p className="text-white text-sm sm:text-lg">{skill.name}</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </Marquee>

                {/* Tooltip component - place this once at the end */}
                <Tooltip
                    id="tooltip"
                    className="z-[9999] max-w-xs !bg-[#1a1443] !border !border-violet-500/50 !rounded-lg !text-white !shadow-lg !shadow-violet-500/20"
                    render={({ content }) => {
                        if (!content) return null;
                        const [name, experience, description] = content.split('\n');
                        return (
                            <div className="p-3">
                                <h3 className="font-bold text-lg text-violet-400">{name}</h3>

                                {/* Experience highlight with animated border */}
                                <div className="relative my-2">
                                    <div className="absolute inset-0 bg-violet-500/10 rounded-md animate-pulse"></div>
                                    <span className="relative z-10 inline-block bg-gradient-to-r from-violet-600 to-violet-400 text-white text-sm px-3 py-1.5 rounded-md font-medium">
                                        {experience}
                                    </span>
                                </div>

                                {/* Description with subtle animation on appear */}
                                <motion.p
                                    className="text-sm text-gray-300 mt-2 leading-relaxed"
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    {description}
                                </motion.p>

                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 w-2 h-2 bg-violet-500 rounded-full"></div>
                                <div className="absolute bottom-0 left-0 w-2 h-2 bg-violet-500 rounded-full"></div>
                            </div>
                        );
                    }}
                />
                {skills.map(skill => (
                    <Tooltip
                        key={skill.id}
                        id={skill.id}
                        className="z-[9999] max-w-xs !bg-[#1a1443] !border !border-violet-500/50 !rounded-lg !shadow-lg !shadow-violet-500/20"
                        place="bottom"
                        delayShow={300}
                        delayHide={200}
                    />
                ))}
            </motion.div>
        </div>
    );
};

export default Skills;