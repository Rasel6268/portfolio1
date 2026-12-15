import React from "react";
import { motion, useTransform } from "framer-motion";

const ProjectCard = ({ project, progress, range, targetScale = 1 }) => {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <motion.div
      style={{ scale }}
      className="from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] w-full origin-top shadow-2xl shadow-[#050814]/80 will-change-transform"
    >
      {/* Gradient border lines */}
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
      </div>

      {/* Project title with dots */}
      <div className="px-4 lg:px-8 py-3 lg:py-5 relative">
        <div
          className="flex flex-row space-x-1 lg:space-x-2 absolute top-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-red-400"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-orange-400"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-green-200"></div>
        </div>
        <p className="text-center ml-8 text-[#16f2b3] text-base lg:hidden truncate">
          {project.title.length > 25
            ? project.title.slice(0, 25) + "..."
            : project.title}
        </p>

        {/* Desktop: show full title */}
        <p className="text-center ml-8 text-[#16f2b3] text-xl hidden lg:block">
          {project.title}
        </p>
      </div>

      {/* Project details in code format */}
      <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
        <code className="font-mono text-xs md:text-sm lg:text-base">
          <div>
            <span className="mr-2 text-pink-500">const</span>
            <span className="mr-2 text-white">project</span>
            <span className="mr-2 text-pink-500">=</span>
            <span className="text-gray-400">{"{"}</span>
          </div>

          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
            <span className="text-gray-400">'</span>
            <span className="text-amber-300">{project.title}</span>
            <span className="text-gray-400">',</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2">
            <span className="text-white">tools:</span>
            <span className="text-gray-400"> [</span>
            {project.tools.map((tool, index) => (
              <React.Fragment key={tool}>
                <span className="text-gray-400">'</span>
                <span className="text-amber-300">{tool}</span>
                <span className="text-gray-400">'</span>
                {index < project.tools.length - 1 ? (
                  <span className="text-gray-400">, </span>
                ) : null}
              </React.Fragment>
            ))}
            <span className="text-gray-400">],</span>
          </div>

          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">myRole:</span>
            <span className="text-orange-400">{project.role}</span>
            <span className="text-gray-400">,</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2">
            <span className="text-white">Description:</span>
            <span className="text-cyan-400"> {project.description}</span>
            <span className="text-gray-400">,</span>
          </div>

          <div>
            <span className="text-gray-400">{"};"}</span>
          </div>
        </code>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
