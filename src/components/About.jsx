import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiGlobe, FiTool, FiZap } from 'react-icons/fi';

const About = () => {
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

    const traits = [
        { icon: <FiZap className="mr-2" />, text: "Quick learner" },
        { icon: <FiTool className="mr-2" />, text: "Self-taught" },
        { icon: <FiCode className="mr-2" />, text: "Problem solver" },
        { icon: <FiCpu className="mr-2" />, text: "Tech enthusiast" },
        { icon: <FiGlobe className="mr-2" />, text: "Global perspective" }
    ];

    return (
        <div id="about" className="my-12 lg:my-24 relative border-t border-[#25213b] pt-12">
            {/* Background effect */}
            <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-16 right-[10%] translate-x-1/2 filter blur-3xl opacity-20"></div>

            {/* Section divider */}
            <div className="flex justify-center -translate-y-[1px]">
                <div className="w-3/4">
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
                </div>
            </div>

            {/* "ABOUT ME" label - animated */}
            <motion.div 
                className="hidden lg:flex flex-col items-center absolute top-16 -right-8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
            >
                <motion.span 
                    className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md"
                    whileHover={{ scale: 1.05 }}
                >
                    ABOUT ME
                </motion.span>
                <span className="h-36 w-[2px] bg-[#1a1443]"></span>
            </motion.div>

            {/* Content section */}
            <motion.div 
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 px-4"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
            >
                {/* Text Section */}
                <motion.div 
                    className="order-2 lg:order-1 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37]"
                    variants={item}
                    whileHover={{ y: -5 }}
                >
                    {/* Terminal header */}
                    <div className="flex flex-row">
                        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
                        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
                    </div>
                    <div className="px-4 lg:px-8 py-5">
                        <div className="flex flex-row space-x-2">
                            <motion.div 
                                className="h-3 w-3 rounded-full bg-red-400"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            ></motion.div>
                            <motion.div 
                                className="h-3 w-3 rounded-full bg-orange-400"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
                            ></motion.div>
                            <motion.div 
                                className="h-3 w-3 rounded-full bg-green-200"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 2, delay: 0.4 }}
                            ></motion.div>
                        </div>
                    </div>

                    {/* Terminal content */}
                    <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
                        <code className="font-mono text-xs md:text-sm lg:text-base">
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <span className="text-pink-500 mr-2">const</span>
                                <span className="text-white mr-2">aboutMe</span>
                                <span className="text-pink-500 mr-2">=</span>
                                <span className="text-gray-400">{"{"}</span>
                            </motion.div>
                            
                            {[
                                { key: 'name', value: 'MD.Rasel' },
                                { key: 'role', value: 'Professional Programmer' },
                                { key: 'passion', value: 'Exploring new technologies' },
                                { key: 'specialization', value: 'JavaScript development' },
                                { key: 'goal', value: 'Make the web more open to the world' },
                            ].map((line, index) => (
                                <motion.div 
                                    key={line.key}
                                    className="ml-4 lg:ml-8"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + (index * 0.1) }}
                                >
                                    <span className="text-white mr-2">{line.key}:</span>
                                    <span className="text-gray-400">'</span>
                                    <span className="text-amber-300">{line.value}</span>
                                    <span className="text-gray-400">',</span>
                                </motion.div>
                            ))}

                            <motion.div 
                                className="ml-4 lg:ml-8"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                            >
                                <span className="text-white mr-2">traits:</span>
                                <span className="text-gray-400">[</span>
                                {traits.map((trait, i) => (
                                    <React.Fragment key={i}>
                                        <span className="text-gray-400">'</span>
                                        <span className="text-amber-300">{trait.text}</span>
                                        <span className="text-gray-400">{i < traits.length - 1 ? "', " : "'"}</span>
                                    </React.Fragment>
                                ))}
                                <span className="text-gray-400">],</span>
                            </motion.div>

                            <motion.div 
                                className="ml-4 lg:ml-8"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.9 }}
                            >
                                <span className="text-green-400">availableForWork:</span>
                                <span className="text-orange-400"> true</span>
                                <span className="text-gray-400">,</span>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                            >
                                <span className="text-gray-400">{"};"}</span>
                            </motion.div>
                        </code>

                        {/* Traits visualization */}
                        <motion.div 
                            className="mt-6 flex flex-wrap gap-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.1 }}
                        >
                            {traits.map((trait, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05 }}
                                    className="flex items-center px-3 py-1 bg-[#1a1443] rounded-full text-sm text-violet-200"
                                >
                                    {trait.icon}
                                    {trait.text}
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>

                {/* Image Section */}
                <motion.div 
                    className="flex justify-center order-1 lg:order-2"
                    variants={item}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        whileHover={{ scale: 1.05 }}
                        className="relative"
                    >
                        <img
                            alt="MD.Rasel"
                            loading="lazy"
                            width="280"
                            height="280"
                            decoding="async"
                            className="rounded-lg transition-all duration-300 hover:grayscale-0 hover:scale-105 cursor-pointer border-2 border-[#1a1443] shadow-lg"
                            src="https://i.ibb.co/HT6Xj3p3/469258849-1972277516606363-3643649948567740166-n.jpg"
                        />
                        <motion.div 
                            className="absolute -bottom-5 -right-5 bg-gradient-to-r from-pink-500 to-violet-600 text-white px-4 py-2 rounded-lg shadow-lg"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            whileHover={{ scale: 1.1 }}
                        >
                            <span className="font-bold">Open to Work</span>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Skills/Technologies section */}
            <motion.div 
                className="mt-16 px-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
            >
                <div className="max-w-4xl mx-auto bg-[#1a1443] rounded-lg p-6 lg:p-8">
                    <h3 className="text-xl font-bold text-white mb-4 text-center">Technologies I Work With</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                        {[
                            'JavaScript', 'React', 'Node.js', 
                            'TypeScript', 'Next.js', 'Tailwind',
                            'MongoDB', 'Express', 'Git', 
                            'GraphQL', 'Python', 'Docker'
                        ].map((tech, index) => (
                            <motion.div
                                key={tech}
                                className="bg-[#25213b] text-center py-2 px-3 rounded-md text-sm text-violet-200"
                                whileHover={{ y: -3, backgroundColor: '#3b2d7a' }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + (index * 0.05) }}
                            >
                                {tech}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default About;