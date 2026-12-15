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
    current: "text-pink-500 hover:text-white border-pink-500/50",
    learning: "text-blue-500 hover:text-white border-blue-500/50",
    future: "text-yellow-500 hover:text-white border-yellow-500/50",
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

  const PORTRAIT_BASE_URL =
    "https://ik.imagekit.io/Soclav/WhatsApp%20Image%202026-11-17%20at%203.13.22%20AM.jpeg";
  const PORTRAIT_SRC = `${PORTRAIT_BASE_URL}?tr=w-740,q-82,f-auto`;
  const PORTRAIT_SRCSET = `${PORTRAIT_BASE_URL}?tr=w-370,q-82,f-auto 370w, ${PORTRAIT_BASE_URL}?tr=w-740,q-82,f-auto 740w`;

  return (
    <section
      id="about"
      className="my-12 lg:my-24 relative z-20 border-t border-[#25213b] pt-12 scroll-mt-24"
      aria-label="About Me"
    >
      {/* Background effect */}
      <div
        className="w-[240px] h-[240px] rounded-full absolute top-10 right-[6%] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(167, 139, 250, 0.2) 0%, rgba(167, 139, 250, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Section divider */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
        </div>
      </div>

      {/* Mobile section heading */}
      <div className="flex lg:hidden justify-center mt-6 mb-2">
        <div className="flex items-center">
          <span className="w-16 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-lg font-semibold rounded-md mx-3 border border-[#2a1a6e]">
            ABOUT ME
          </span>
          <span className="w-16 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {/* Desktop rotated "ABOUT ME" label */}
      <motion.div
        className="hidden lg:flex flex-col items-center absolute top-20 -right-8 pointer-events-none"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ delay: 0.2 }}
      >
        <motion.span
          className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md border border-[#2a1a6e] shadow-lg pointer-events-auto"
          whileHover={{ scale: 1.05 }}
        >
          ABOUT ME
        </motion.span>
        <span className="h-36 w-[2px] bg-gradient-to-b from-[#1a1443] to-transparent"></span>
      </motion.div>

      {/* Content section */}
      <motion.div
        className="mt-8 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center px-4 lg:pr-12"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
      >
        {/* Text Section */}
        <motion.div
          className="lg:col-span-7 order-2 lg:order-1 from-[#0d1224] border-[#1b2c68a0] relative rounded-xl border bg-gradient-to-r to-[#0a0d37] shadow-xl"
          variants={item}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
        >
      {/* Terminal header */}
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
      </div>
      <div className="px-4 lg:px-8 py-5">
          <div className="flex flex-row space-x-2" aria-hidden="true">
            <div className="h-3 w-3 rounded-full bg-red-400"></div>
            <div className="h-3 w-3 rounded-full bg-orange-400"></div>
            <div className="h-3 w-3 rounded-full bg-green-200"></div>
          </div>
        </div>

        {/* Terminal content */}
        <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
          <code className="font-mono text-xs md:text-sm lg:text-base">
            <div>
              <span className="text-pink-500 mr-2">const</span>
              <span className="text-white mr-2">aboutMe</span>
              <span className="text-pink-500 mr-2">=</span>
              <span className="text-gray-400">{"{"}</span>
            </div>

            {[
              { key: "name", value: "MD. Rasel" },
              { key: "role", value: "Professional Programmer" },
              { key: "passion", value: "Exploring new technologies" },
              { key: "specialization", value: "JavaScript development" },
              { key: "goal", value: "Make the web more open to the world" },
            ].map((line) => (
              <div
                key={line.key}
                className="ml-4 lg:ml-8"
              >
                <span className="text-white mr-2">{line.key}:</span>
                <span className="text-gray-400">'</span>
                <span className="text-amber-300">{line.value}</span>
                <span className="text-gray-400">',</span>
              </div>
            ))}

            <div className="ml-4 lg:ml-8">
              <span className="text-white mr-2">traits:</span>
              <span className="text-gray-400">[</span>
              {traits.map((trait, i) => (
                  <React.Fragment key={trait.text}>
                    <span className="text-gray-400">'</span>
                    <span className="text-amber-300">{trait.text}</span>
                    <span className="text-gray-400">
                      {i < traits.length - 1 ? "', " : "'"}
                    </span>
                  </React.Fragment>
                ))}
                <span className="text-gray-400">],</span>
              </div>

              <div className="ml-4 lg:ml-8">
                <span className="text-green-400">availableForWork:</span>
                <span className="text-orange-400"> true</span>
                <span className="text-gray-400">,</span>
              </div>

              <div>
                <span className="text-gray-400">{"};"}</span>
              </div>
            </code>

          {/* Traits visualization */}
          <div className="mt-6 flex flex-wrap gap-2">
              {
                traits.map((trait) => (
                  <motion.div
                    key={trait.text}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center px-3 py-1 bg-[#1a1443] rounded-full text-sm text-violet-200 border border-[#2a1a6e] cursor-default"
                  >
                    {trait.icon}
                    {trait.text}
                  </motion.div>
                ))
              }
            </div>
        </div>
    </motion.div>

        {/* Image Section */}
        <motion.div
          className="lg:col-span-5 order-1 lg:order-2 flex justify-center items-center pb-4 lg:pb-0"
          variants={item}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-[320px] sm:max-w-[350px] lg:max-w-[370px]"
          >
            {/* Subtle ambient glow behind portrait */}
            <div
              className="absolute -inset-4 rounded-3xl pointer-events-none -z-10"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(139, 92, 246, 0.28) 0%, rgba(236, 72, 153, 0.14) 45%, rgba(13, 18, 36, 0) 75%)",
              }}
              aria-hidden="true"
            />

            {/* Gradient border frame matching portfolio dark cyber palette */}
            <div className="p-[2px] rounded-2xl bg-gradient-to-br from-pink-500/60 via-violet-500/50 to-[#16f2b3]/50 shadow-2xl shadow-[#050814]/80">
              <div className="relative overflow-hidden rounded-[14px] bg-[#0d1224] aspect-[10/9]">
                <img
                  alt="Portrait of Md. Rasel Hossin Emeli"
                  loading="lazy"
                  width="370"
                  height="333"
                  decoding="async"
                  src={PORTRAIT_SRC}
                  srcSet={PORTRAIT_SRCSET}
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 350px, 370px"
                  className="w-full h-full object-cover object-[50%_18%]"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.srcSet = "";
                    e.currentTarget.src = "/logo.png";
                  }}
                />
                {/* Soft bottom vignette so daylight portrait blends cleanly into dark UI */}
                <div
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d1224]/75 via-[#0d1224]/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Anchored availability badge hugging the bottom-right corner */}
            <motion.div
              className="absolute -bottom-4 right-3 sm:-right-3 z-10 flex items-center gap-2 bg-gradient-to-r from-pink-500 to-violet-600 text-white px-4 py-2 rounded-xl shadow-xl shadow-[#050814]/70 border border-white/15"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16f2b3] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16f2b3]"></span>
              </span>
              <span className="text-sm font-semibold tracking-wide cursor-default">
                Open to Work
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

  {/* Skills/Technologies section */ }
  <motion.section
    id="technologies"
    className="my-24 relative border-t border-[#25213b] pt-12 scroll-mt-24"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: "some" }}
    transition={{ duration: 0.5 }}
  >
    {/* Background effect */}
    <div
      className="w-[220px] h-[220px] rounded-full absolute top-10 right-[6%] pointer-events-none"
      style={{
        background:
          "radial-gradient(circle, rgba(167, 139, 250, 0.2) 0%, rgba(167, 139, 250, 0) 70%)",
      }}
      aria-hidden="true"
    />

    {/* Section divider */}
    <div className="flex justify-center -translate-y-[1px]">
      <div className="w-3/4">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
      </div>
    </div>

    {/* "TECH STACK" label - animated */}
    <motion.div
      className="hidden lg:flex flex-col items-center absolute top-16 -right-8 pointer-events-none"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ delay: 0.2 }}
    >
      <motion.span
        className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md border border-[#2a1a6e] shadow-lg pointer-events-auto"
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
          <div className="flex flex-row space-x-2 mb-6" aria-hidden="true">
            <div className="h-3 w-3 rounded-full bg-red-400"></div>
            <div className="h-3 w-3 rounded-full bg-orange-400"></div>
            <div className="h-3 w-3 rounded-full bg-green-200"></div>
          </div>

          {/* Technologies grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                className={`flex items-center justify-center py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-200 border-2 ${statusColors[tech.status]}`}
                whileHover={{ y: -5, scale: 1.05 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  delay: 0.05 + index * 0.025,
                  duration: 0.35,
                  ease: "easeOut",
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
                <div key={status} className="flex items-center justify-center">
                  <span className="flex items-center">
                    <span className={`w-3 h-3 rounded-full mr-2 ${status === 'current' ? 'bg-gradient-to-r from-pink-500 to-violet-600' :
                        status === 'learning' ? 'bg-gradient-to-r from-blue-500 to-blue-700' :
                          'bg-gradient-to-r from-yellow-500 to-yellow-700'
                      }`}></span>
                    <span className={`${status === 'current' ? 'text-pink-400' :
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
    </section >
    );
};

export default About;
