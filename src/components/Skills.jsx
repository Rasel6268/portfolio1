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
      <section
        id="skills"
        className="relative z-40 border-t my-12 lg:my-24 border-[#25213b] scroll-mt-20"
        aria-label="Technical Skills"
      >
        <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20 pointer-events-none"></div>

        <div className="flex justify-center -translate-y-[1px]">
          <div className="w-3/4">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
          </div>
        </div>

        <div className="flex justify-center my-5 lg:py-8">
          <div className="flex items-center">
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
            <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md font-semibold">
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
          <Marquee speed={45} pauseOnHover gradient={false}>
            {skills.map((skill) => (
              <motion.div
                key={skill.id}
                className="w-36 min-w-fit h-fit flex flex-col items-center justify-center transition-all duration-300 m-3 sm:m-5 rounded-lg group relative cursor-pointer"
                whileHover={{ scale: 1.1 }}
                variants={item}
                data-tooltip-id="skill-tooltip"
                data-tooltip-content={`${skill.name}\n${skill.experience}\n${skill.description}`}
                data-tooltip-place="bottom"
                tabIndex={0}
                role="button"
                aria-label={`${skill.name} - ${skill.experience}`}
              >
              <div
                className="h-full w-full rounded-lg border border-[#1f223c] bg-[#11152c] shadow-none group-hover:border-violet-500 transition-all duration-300"
              >
                <div className="flex -translate-y-[1px] justify-center">
                  <div className="w-3/4">
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center gap-3 p-6 relative">
                  <div className="h-8 sm:h-10 flex items-center justify-center">
                    <img
                      alt={`${skill.name} logo`}
                      loading="lazy"
                      width={40}
                      height={40}
                      className="h-10 w-10 object-contain rounded-lg"
                      src={skill.icon}
                    />
                  </div>
                  <p className="text-white text-sm sm:text-base font-medium">{skill.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </Marquee>

        {/* Unified, high-performance single tooltip instance */}
        <Tooltip
          id="skill-tooltip"
          className="z-[9999] max-w-xs !bg-[#1a1443] !border !border-violet-500/50 !rounded-lg !text-white !shadow-xl !shadow-violet-500/20"
          render={({ content }) => {
            if (!content) return null;
            const [name, experience, description] = content.split('\n');
            return (
              <div className="p-3">
                <h4 className="font-bold text-lg text-violet-400">{name}</h4>
                <div className="relative my-2">
                  <span className="relative z-10 inline-block bg-gradient-to-r from-violet-600 to-violet-400 text-white text-xs px-2.5 py-1 rounded-md font-medium">
                    {experience}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">
                  {description}
                </p>
              </div>
            );
          }}
        />
      </motion.div>
    </section>
  );
};

export default Skills;
