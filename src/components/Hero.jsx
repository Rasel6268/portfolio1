import React from 'react';
import TypeWriterEffect from 'react-typewriter-effect';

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
    return (
       <section class="relative flex flex-col items-center justify-between py-4 lg:py-12">
            <img
              alt="Hero"
              loading="lazy"
              width="1572"
              height="795"
              decoding="async"
              data-nimg="1"
              className="absolute -top-[98px] -z-10"
              style={{ color: "transparent" }}
              src="/hero.svg"
            />
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-y-8 lg:gap-12 items-start">
              <div class="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10">
                <h1 className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
                  Hello, <br />
                  This is <span className="text-pink-500">Rasel</span>, I'm a Professional<TypeWriterEffect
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
                </h1>

                <div class="my-12 flex items-center gap-5 text-pink-500">
                  <a
                    href="https://github.com/said7388"
                    target="_blank"
                    class="hover:scale-125 transition-all duration-300"
                  >
                    <i class="fab fa-github text-2xl"></i>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/abu-said-bd/"
                    target="_blank"
                    class="hover:scale-125 transition-all duration-300"
                  >
                    <i class="fab fa-linkedin text-2xl"></i>
                  </a>
                  <a
                    href="https://www.facebook.com/abusaid.riyaz/"
                    target="_blank"
                    class="hover:scale-125 transition-all duration-300"
                  >
                    <i class="fab fa-facebook text-2xl"></i>
                  </a>
                  <a
                    href="https://leetcode.com/said3812/"
                    target="_blank"
                    class="hover:scale-125 transition-all duration-300"
                  >
                    <i class="fas fa-code text-2xl"></i>
                  </a>
                  <a
                    href="https://twitter.com/said7388"
                    target="_blank"
                    class="hover:scale-125 transition-all duration-300"
                  >
                    <i class="fab fa-twitter text-2xl"></i>
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  {/* Contact Me Button */}
                  <a
                    href="#contact"
                    className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600"
                  >
                    <button className="px-3 text-xs md:px-8 py-3 md:py-4 bg-[#0d1224] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out md:font-semibold flex items-center gap-1 hover:gap-3">
                      <span>Contact me</span>
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 24 24"
                        height="16"
                        width="16"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M2 22C2 17.5817 5.58172 14 10 14C14.4183 14 18 17.5817 18 22H2ZM10 13C6.685 13 4 10.315 4 7C4 3.685 6.685 1 10 1C13.315 1 16 3.685 16 7C16 10.315 13.315 13 10 13ZM20 17H24V19H20V17ZM17 12H24V14H17V12ZM19 7H24V9H19V7Z" />
                      </svg>
                    </button>
                  </a>

                  {/* Get Resume Button */}
                  <a
                    href="https://drive.google.com/file/d/1eyutpKFFhJ9X-qpQGKhUNnVRkB5Wer00/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
                  >
                    <span>Get Resume</span>
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      height="16"
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path fill="none" d="M0 0h24v24H0z" />
                      <path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="order-1 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37]">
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
                        <span key={index}>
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
              </div>
            </div>
          </section>
    );
};

export default Hero;