import React, { useState } from 'react';

const ProjectPortfolio = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const projects = [
        {
            id: 1,
            title: 'E-commerce Platform',
            description: 'A full-stack e-commerce application with cart functionality and payment integration.',
            tags: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
            category: 'Full Stack',
            imageUrl: '/project1.jpg',
            liveUrl: 'https://example.com',
            codeUrl: 'https://github.com/you/ecommerce'
        },
        {
            id: 2,
            title: 'Task Management App',
            description: 'A productivity application for managing tasks with drag-and-drop functionality.',
            tags: ['React', 'Firebase', 'Redux', 'Tailwind'],
            category: 'Frontend',
            imageUrl: '/project2.jpg',
            liveUrl: 'https://example.com/taskapp',
            codeUrl: 'https://github.com/you/taskapp'
        },
        {
            id: 3,
            title: 'Portfolio Website',
            description: 'A responsive portfolio website built with React and Tailwind CSS.',
            tags: ['React', 'Tailwind', 'Framer Motion'],
            category: 'Frontend',
            imageUrl: '/project3.jpg',
            liveUrl: 'https://example.com/portfolio',
            codeUrl: 'https://github.com/you/portfolio'
        },
    ];

    // Get unique categories
    const categories = ['All', ...new Set(projects.map(project => project.category))];

    // Filter projects based on active filter
    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    return (
        <div
            id="projects"
            className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
        >
            <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20"></div>

            <div className="flex justify-center -translate-y-[1px]">
                <div className="w-3/4">
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
                </div>
            </div>

            <div className="flex justify-center my-5 lg:py-8">
                <div className="flex flex-col items-center">
                    {/* Title with horizontal lines */}
                    <div className="flex items-center">
                        <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                        <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md mx-3">
                            Project Portfolio
                        </span>
                        <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                    </div>

                    {/* Description text */}
                    <p className="mt-4 text-gray-400 text-center max-w-2xl">
                        A collection of my recent work demonstrating my skills and passion.
                    </p>
                </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveFilter(category)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === category
                                ? 'bg-gradient-to-r from-pink-500 to-violet-600 text-white'
                                : 'bg-[#1a1443] text-gray-300 hover:bg-[#25213b]'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
                {filteredProjects.map((project) => (
                    <div
                        key={project.id}
                        className="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group"
                    >
                        <div className="h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
                            <img
                                src={project.imageUrl}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                            />
                        </div>

                        <div className="p-4">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                                <div className="flex space-x-2">
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-400 hover:text-blue-300"
                                            title="Live Demo"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                                            </svg>
                                        </a>
                                    )}
                                    {project.codeUrl && (
                                        <a
                                            href={project.codeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-gray-300"
                                            title="View Code"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </a>
                                    )}
                                </div>
                            </div>

                            <p className="text-gray-400 mb-4">{project.description}</p>

                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="px-2 py-1 bg-[#25213b] text-violet-200 text-xs font-medium rounded"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Live Demo Button */}
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-4 py-2 text-center text-xs font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline w-full justify-center"
                                >
                                    <span>Live Demo</span>
                                    <svg
                                        stroke="currentColor"
                                        fill="currentColor"
                                        strokeWidth="0"
                                        viewBox="0 0 448 512"
                                        height="14"
                                        width="14"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z"></path>
                                    </svg>
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center mt-5 lg:mt-12">
                <a
                    className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
                    role="button"
                    href="#"
                >
                    <span>View More Projects</span>
                    <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 448 512"
                        height="16"
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z"></path>
                    </svg>
                </a>
            </div>
        </div>
    );
};

export default ProjectPortfolio;