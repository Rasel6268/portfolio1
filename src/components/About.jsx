import React from "react";
import { motion } from "framer-motion";
import { FiCode, FiCpu, FiGlobe, FiTool, FiZap } from "react-icons/fi";

const About = () => {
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

  const technologies = [
    { name: "JavaScript", status: "current" },
    { name: "React", status: "current" },
    { name: "Node.js", status: "current" },
    { name: "TypeScript", status: "learning" },
    { name: "Next.js", status: "learning" },
    { name: "Tailwind", status: "current" },
    { name: "MongoDB", status: "current" },
    { name: "Express", status: "current" },
    { name: "Git", status: "current" },
    { name: "GraphQL", status: "future" },
    { name: "Python", status: "future" },
    { name: "Docker", status: "future" },
  ];

   const statusColors = {
    current: "text-pink-500 hover:text-white",
    learning: "text-blue-500 hover:text-white",
    future: "text-yellow-500 hover:text-white",
  };

  const statusBorders = {
    current: "bg-gradient-to-r from-pink-500 to-violet-600",
    learning: "bg-gradient-to-r from-blue-500 to-blue-700",
    future: "bg-gradient-to-r from-yellow-500 to-yellow-700",
  };


  const statusDescriptions = {
    current: "Currently using",
    learning: "Currently learning",
    future: "Future interest",
  };

  const traits = [
    { icon: <FiZap className="mr-2" size={14} />, text: "Quick learner" },
    { icon: <FiTool className="mr-2" size={14} />, text: "Self-taught" },
    { icon: <FiCode className="mr-2" size={14} />, text: "Problem solver" },
    { icon: <FiCpu className="mr-2" size={14} />, text: "Tech enthusiast" },
    { icon: <FiGlobe className="mr-2" size={14} />, text: "Global perspective" },
  ];

  return (
    <div
      id="about"
      className="my-12 lg:my-24 relative border-t border-[#25213b] pt-12"
    >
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
          className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md border border-[#2a1a6e] shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          ABOUT ME
        </motion.span>
        <span className="h-36 w-[2px] bg-gradient-to-b from-[#1a1443] to-transparent"></span>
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
          className="order-2 lg:order-1 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] shadow-xl"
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
                { key: "name", value: "MD.Rasel" },
                { key: "role", value: "Professional Programmer" },
                { key: "passion", value: "Exploring new technologies" },
                { key: "specialization", value: "JavaScript development" },
                { key: "goal", value: "Make the web more open to the world" },
              ].map((line, index) => (
                <motion.div
                  key={line.key}
                  className="ml-4 lg:ml-8"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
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
                    <span className="text-gray-400">
                      {i < traits.length - 1 ? "', " : "'"}
                    </span>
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
                  className="flex items-center px-3 py-1 bg-[#1a1443] rounded-full text-sm text-violet-200 border border-[#2a1a6e] cursor-pointer"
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
              className="absolute -bottom-5 -right-5 bg-gradient-to-r from-pink-500 to-violet-600 text-white px-4 py-2 rounded-lg shadow-lg border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.1 }}
            >
              <span className="font-bold cursor-pointer">Open to Work</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
      
      {/* Skills/Technologies section */}
      <motion.section 
        id="technologies"
        className="my-24 relative border-t border-[#25213b] pt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        {/* Background effect */}
        <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-16 right-[10%] translate-x-1/2 filter blur-3xl opacity-20"></div>
        
        {/* Section divider */}
        <div className="flex justify-center -translate-y-[1px]">
          <div className="w-3/4">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
          </div>
        </div>
        
        {/* "TECH STACK" label - animated */}
        <motion.div
          className="hidden lg:flex flex-col items-center absolute top-16 -right-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <motion.span
            className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md border border-[#2a1a6e] shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            TECH STACK
          </motion.span>
          <span className="h-36 w-[2px] bg-gradient-to-b from-[#1a1443] to-transparent"></span>
        </motion.div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            className="text-3xl font-bold text-white mb-2 text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            My Tech Stack
          </motion.h2>

          <motion.p
            className="text-lg text-gray-300 mb-12 text-center max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Technologies I'm currently using, learning, or planning to explore
          </motion.p>

          <motion.div 
            className="from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] p-8 shadow-xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {/* Terminal-style header */}
            <div className="flex flex-row">
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
              <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
            </div>
            <div className="flex flex-row space-x-2 mb-6">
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

            {/* Technologies grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className={`flex items-center justify-center py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 cursor-default border-2 ${statusColors[tech.status]} cursor-pointer`}
                  whileHover={{ y: -5, scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    delay: 0.1 + index * 0.03,
                    type: "spring",
                    stiffness: 200,
                  }}
                >
                  {tech.name}
                </motion.div>
              ))}
            </div>

            {/* Status legend */}
            <motion.div
              className="mt-8 flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {Object.entries(statusDescriptions).map(([status, description]) => (
                <div key={status} className="flex items-center cursor-pointer justify-center">
                  <span className="flex items-center">
                    <span className={`w-3 h-3 rounded-full mr-2 ${
                      status === 'current' ? 'bg-gradient-to-r from-pink-500 to-violet-600' : 
                      status === 'learning' ? 'bg-gradient-to-r from-blue-500 to-blue-700' : 
                      'bg-gradient-to-r from-yellow-500 to-yellow-700'
                    }`}></span>
                    <span className={`${
                      status === 'current' ? 'text-pink-400' : 
                      status === 'learning' ? 'text-blue-400' : 'text-yellow-400'
                    }`}>
                      {description}
                    </span>
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default About;