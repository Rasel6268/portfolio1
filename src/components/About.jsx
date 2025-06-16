import React from 'react';

const About = () => {
    return (
        <div id="about" className="my-12 lg:my-16 relative">
            {/* "ABOUT ME" label */}
            <div className="hidden lg:flex flex-col items-center absolute top-16 -right-8">
                <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
                    ABOUT ME
                </span>
                <span className="h-36 w-[2px] bg-[#1a1443]"></span>
            </div>

            {/* Content section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                {/* Text Section */}
                <div className="order-2 lg:order-1 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37]">
                    <div className="flex flex-row">
                        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
                        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
                    </div>
                    <div className="px-4 lg:px-8 py-5">
                        <div className="flex flex-row space-x-2">
                            <div className="h-3 w-3 rounded-full bg-red-400"></div>
                            <div className="h-3 w-3 rounded-full bg-orange-400"></div>
                            <div className="h-3 w-3 rounded-full bg-green-200"></div>
                        </div>
                    </div>
                    <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
                        <code className="font-mono text-xs md:text-sm lg:text-base">
                            <div>
                                <span className="text-pink-500 mr-2">const</span>
                                <span className="text-white mr-2">aboutMe</span>
                                <span className="text-pink-500 mr-2">=</span>
                                <span className="text-gray-400">{"{"}</span>
                            </div>
                            <div className="ml-4 lg:ml-8">
                                <span className="text-white mr-2">name:</span>
                                <span className="text-gray-400">'</span>
                                <span className="text-amber-300">MD.Rasel</span>
                                <span className="text-gray-400">',</span>
                            </div>
                            <div className="ml-4 lg:ml-8">
                                <span className="text-white mr-2">role:</span>
                                <span className="text-gray-400">'</span>
                                <span className="text-amber-300">Professional Programmer</span>
                                <span className="text-gray-400">',</span>
                            </div>
                            <div className="ml-4 lg:ml-8">
                                <span className="text-white mr-2">traits:</span>
                                <span className="text-gray-400">[</span>
                                <span className="text-gray-400">'</span>
                                <span className="text-amber-300">Quick learner</span>
                                <span className="text-gray-400">', </span>
                                <span className="text-gray-400">'</span>
                                <span className="text-amber-300">Self-taught</span>
                                <span className="text-gray-400">', </span>
                                <span className="text-gray-400">'</span>
                                <span className="text-amber-300">Problem solver</span>
                                <span className="text-gray-400">'</span>
                                <span className="text-gray-400">],</span>
                            </div>
                            <div className="ml-4 lg:ml-8">
                                <span className="text-white mr-2">passion:</span>
                                <span className="text-gray-400">'</span>
                                <span className="text-amber-300">Exploring new technologies</span>
                                <span className="text-gray-400">',</span>
                            </div>
                            <div className="ml-4 lg:ml-8">
                                <span className="text-white mr-2">specialization:</span>
                                <span className="text-gray-400">'</span>
                                <span className="text-amber-300">JavaScript development</span>
                                <span className="text-gray-400">',</span>
                            </div>
                            <div className="ml-4 lg:ml-8">
                                <span className="text-white mr-2">goal:</span>
                                <span className="text-gray-400">'</span>
                                <span className="text-amber-300">Make the web more open to the world</span>
                                <span className="text-gray-400">',</span>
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
                    </div>
                </div>

                {/* Image Section */}
                <div className="flex justify-center order-1 lg:order-2">
                    <img
                        alt="MD.Rasel"
                        loading="lazy"
                        width="280"
                        height="280"
                        decoding="async"
                        className="rounded-lg transition-all duration-1000  hover:grayscale-0 hover:scale-110 cursor-pointer"
                        src="https://i.ibb.co/HT6Xj3p3/469258849-1972277516606363-3643649948567740166-n.jpg" 
                    />
                </div>
            </div>
        </div>
    );
};

export default About;