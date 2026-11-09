import React from 'react';
import { motion } from 'framer-motion';
import TypeWriterEffect from 'react-typewriter-effect';
import { FiGithub, FiLinkedin, FiFacebook, FiTwitter } from 'react-icons/fi';
import { FaDownload } from 'react-icons/fa';

const Hero = () => {
  const coder = {
    name: "Md. Rasel Hossin Emeli",
    skills: [
      "React",
      "NuxtJS",
      "Express",
      "Laravel",
      "MySql",
      "MongoDB",
      "NodeJs"
    ],
    hardWorker: true,
    quickLearner: true,
    problemSolver: true,
    hireable() {
      return this.hardWorker && this.problemSolver && this.skills.length >= 5;
    },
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

  const socialLinks = [
    { icon: <FiGithub />, url: "https://github.com/Rasel6268", label: "GitHub Profile" },
    { icon: <FiLinkedin />, url: "https://www.linkedin.com/in/webdebwithrasel/", label: "LinkedIn Profile" },
    { icon: <FiFacebook />, url: "https://www.facebook.com/abusaid.riyaz/", label: "Facebook Profile" },
    { icon: <FiTwitter />, url: "https://x.com/BMRasel88309067", label: "Twitter / X Profile" }
  ];

  return (
      <section className="relative flex flex-col items-center justify-between py-4 lg:py-12 border-b border-[#25213b]" aria-label="Hero Section">
        {/* Background SVG - Eager load with fetchPriority high for optimal LCP */}
        <motion.img
          alt="Developer workspace illustration pattern"
          loading="eager"
          fetchpriority="high"
          width="1572"
          height="795"
          decoding="async"
          className="absolute top-0 left-0 w-full h-full object-cover -z-10 opacity-30 pointer-events-none"
          src="/hero.svg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 0.8 }}
        />

        {/* Background glow effect */}
        <div className="w-[200px] h-[200px] bg-violet-100 rounded-full absolute top-1/4 left-1/4 filter blur-3xl opacity-10 -z-10 pointer-events-none"></div>
        <div className="w-[150px] h-[150px] bg-pink-100 rounded-full absolute bottom-1/4 right-1/4 filter blur-3xl opacity-10 -z-10 pointer-events-none"></div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-y-8 lg:gap-12 items-start max-w-7xl mx-auto px-4"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Text Content */}
          <motion.div
            className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10"
            variants={item}
          >
            <motion.h1
              className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem] mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Hello, <br />
              This is <span className="text-pink-500">Rasel</span>, I'm a Professional
              <TypeWriterEffect
                textStyle={{
                  color: '#16f2b3',
                  display: 'inline',
                  fontWeight: 'inherit',
                  fontSize: 'inherit'
                }}
                startDelay={1000}
                cursorColor="#16f2b3"
                multiText={[
                  ' Software Developer',
                  ' Frontend Developer',
                  ' Backend Developer',
                  ' Full Stack Engineer',
                  ' React Developer'
                ]}
                multiTextDelay={1000}
                typeSpeed={100}
                multiTextLoop={true}
              />
            </motion.h1>

            <motion.p
              className="text-gray-400 mb-8 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Crafting digital experiences with clean, efficient code and innovative solutions.
            </motion.p>

            {/* Social Links */}
            <motion.div
              className="my-6 flex items-center gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-pink-500 hover:text-violet-400 text-2xl transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded p-1"
                  whileHover={{ y: -5, scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + (index * 0.1) }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-4 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {/* Contact Me Button */}
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  window.history.pushState(null, '', '#contact');
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                  <span className="relative inline-flex items-center gap-2 overflow-hidden bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 rounded-full text-white font-medium group cursor-pointer shadow-lg hover:shadow-pink-500/25 transition-all">
                    <span className="relative z-10 flex items-center gap-2">
                      <span>Contact me</span>
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 24 24"
                        height="16"
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path d="M2 22C2 17.5817 5.58172 14 10 14C14.4183 14 18 17.5817 18 22H2ZM10 13C6.685 13 4 10.315 4 7C4 3.685 6.685 1 10 1C13.315 1 16 3.685 16 7C16 10.315 13.315 13 10 13ZM20 17H24V19H20V17ZM17 12H24V14H17V12ZM19 7H24V9H19V7Z" />
                      </svg>
                    </span>
                    <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </span>
            </motion.a>

            {/* Get Resume Button */}
            <motion.a
              href="https://drive.google.com/file/d/1klK9ub579Ksjy86oPwOq2J56cp5H5JwI/view"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Rasel's Resume in PDF"
              className="flex items-center gap-2 rounded-full bg-[#1a1443] px-6 py-3 text-white font-medium hover:bg-[#25213b] transition-colors duration-300 border border-[#2a2e5a] shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Get Resume</span>
              <FaDownload className="text-pink-500" aria-hidden="true" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Code Card Visual */}
        <motion.div
          className="order-1 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] shadow-2xl"
          variants={item}
          whileHover={{ y: -5 }}
        >
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>
          <div className="px-4 lg:px-8 py-5">
              <div className="flex flex-row space-x-2" aria-hidden="true">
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
            <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
              <code className="font-mono text-xs md:text-sm lg:text-base">
                <div>
                  <span className="text-pink-500 mr-2">const</span>
                  <span className="text-white mr-2">coder</span>
                  <span className="text-pink-500 mr-2">=</span>
                  <span className="text-gray-400">{"{"}</span>
                </div>
                <div className="ml-4 lg:ml-8">
                  <span className="text-white mr-2">name:</span>
                  <span className="text-gray-400">'</span>
                  <span className="text-amber-300">{coder.name}</span>
                  <span className="text-gray-400">',</span>
                </div>
                <div className="ml-4 lg:ml-8">
                  <span className="text-white">skills:</span>
                  <span className="text-gray-400">[</span>
                  {coder.skills.map((skill, index) => (
                  <span key={skill}>
                    <span className="text-gray-400">'</span>
                    <span className="text-amber-300">{skill}</span>
                    <span className="text-gray-400">
                      '{index < coder.skills.length - 1 && ", "}
                    </span>
                  </span>
                ))}
                <span className="text-gray-400">],</span>
              </div>
              <div className="ml-4 lg:ml-8">
                <span className="text-white">hardWorker:</span>{" "}
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div className="ml-4 lg:ml-8">
                <span className="text-white">quickLearner:</span>{" "}
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div className="ml-4 lg:ml-8">
                <span className="text-white">problemSolver:</span>{" "}
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div className="ml-4 lg:ml-8">
                <span className="text-green-400">hireable:</span>{" "}
                <span className="text-orange-400">function</span>
                <span className="text-gray-400">() {"{"}</span>
              </div>
              <div className="ml-8 lg:ml-16">
                <span className="text-orange-400">return</span>
                <span className="text-gray-400">(</span>
              </div>
              <div className="ml-12 lg:ml-24">
                <span className="text-cyan-400">this.</span>
                <span className="text-white">hardWorker</span>
                <span className="text-amber-300"> && </span>
              </div>
              <div className="ml-12 lg:ml-24">
                <span className="text-cyan-400">this.</span>
                <span className="text-white">problemSolver</span>
                <span className="text-amber-300"> && </span>
              </div>
              <div className="ml-12 lg:ml-24">
                <span className="text-cyan-400">this.</span>
                <span className="text-white">skills.length</span>
                <span className="text-amber-300"> &gt;= </span>
                <span className="text-orange-400">5</span>
              </div>
              <div className="ml-8 lg:ml-16">
                <span className="text-gray-400">);</span>
              </div>
              <div className="ml-4 lg:ml-8">
                <span className="text-gray-400">{"}}"},</span>
              </div>
              <div>
                <span className="text-gray-400">{"};"}</span>
              </div>
            </code>
            </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 pointer-events-none"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        aria-hidden="true"
      >
        <div className="w-6 h-10 border-2 border-pink-500 rounded-full flex justify-center items-start p-1">
          <motion.div
            className="w-1 h-2 bg-pink-500 rounded-full"
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
