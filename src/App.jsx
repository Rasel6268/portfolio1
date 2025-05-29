import "./App.css";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import SkillCards from "./components/SkillCards";
import Marquee from "react-fast-marquee";
import Projects from "./pages/Projects";
import Blog from "./components/Blog";
import Contact from "./components/Contact";


function App() {
  const coder = {
    name: "Abu Said",
    skills: [
      "React",
      "NextJS",
      "Redux",
      "Express",
      "NestJS",
      "MySql",
      "MongoDB",
      "Docker",
      "AWS",
    ],

    hardWorker: true,
    quickLearner: true,
    problemSolver: true,
    hireable() {
      return this.hardWorker && this.problemSolver && this.skills.length >= 5;
    },
  };
  const skills = [
    { name: "HTML", icon: "/html.svg" },
    { name: "CSS", icon: "/css.svg" },
    { name: "JavaScript", icon: "/javascript.svg" },
    { name: "TypeScript", icon: "/typescript.svg" },
    { name: "React", icon: "/react.svg" },
    { name: "Next.js", icon: "/nextjs.svg" },
    { name: "Tailwind", icon: "/tailwind.svg" },
    { name: "MongoDB", icon: "/mongodb.svg" },
    { name: "MySQL", icon: "/mysql.svg" },
    { name: "PostgreSQL", icon: "/postgresql.svg" },
    { name: "Git", icon: "/git.svg" },
    { name: "AWS", icon: "/aws.svg" },
    { name: "Docker", icon: "/docker.svg" },
    { name: "Figma", icon: "/figma.svg" },
    { name: "Firebase", icon: "/firebase.svg" },
  ];

  return (
    <>
      <div className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
        <nav className="bg-transparent">
          <div className="flex items-center justify-between py-5 px-4 md:px-8">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/" className="text-[#16f2b3] text-3xl font-bold">
                ABU SAID
              </a>
            </div>

            {/* Nav Links */}
            <ul
              className="mt-4 flex h-screen max-h-0 w-full flex-col items-start text-sm opacity-0 transition-all duration-500 md:mt-0 md:h-auto md:max-h-screen md:w-auto md:flex-row md:items-center md:space-x-6 md:opacity-100"
              id="navbar-default"
            >
              <li>
                <a
                  href="/#about"
                  className="block px-4 py-2 text-white transition-colors duration-300 hover:text-pink-600"
                >
                  ABOUT
                </a>
              </li>
              <li>
                <a
                  href="/#experience"
                  className="block px-4 py-2 text-white transition-colors duration-300 hover:text-pink-600"
                >
                  EXPERIENCE
                </a>
              </li>
              <li>
                <a
                  href="/#skills"
                  className="block px-4 py-2 text-white transition-colors duration-300 hover:text-pink-600"
                >
                  SKILLS
                </a>
              </li>
              <li>
                <a
                  href="/#education"
                  className="block px-4 py-2 text-white transition-colors duration-300 hover:text-pink-600"
                >
                  EDUCATION
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="block px-4 py-2 text-white transition-colors duration-300 hover:text-pink-600"
                >
                  BLOGS
                </a>
              </li>
              <li>
                <a
                  href="/#projects"
                  className="block px-4 py-2 text-white transition-colors duration-300 hover:text-pink-600"
                >
                  PROJECTS
                </a>
              </li>
            </ul>
          </div>
        </nav>
        <div>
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
                <h1 class="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
                  Hello, <br />
                  This is <span class="text-pink-500">ABU SAID</span>, I'm a
                  Professional
                  <span class="text-[#16f2b3]">Software Developer</span>.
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
              <div className="order-2 lg:order-1">
                <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
                  Who I am?
                </p>
                <p className="text-gray-200 text-sm lg:text-lg">
                  My name is ABU SAID. I am a professional and enthusiastic
                  programmer in my daily life. I am a quick learner with a
                  self-learning attitude. I love to learn and explore new
                  technologies and am passionate about problem-solving. I love
                  almost all the stacks of web application development and love
                  to make the web more open to the world. My core skill is based
                  on JavaScript and I love to do most of the things using
                  JavaScript. I am available for any kind of job opportunity
                  that suits my skills and interests.
                </p>
              </div>

              {/* Image Section */}
              <div className="flex justify-center order-1 lg:order-2">
                <img
                  alt="Abu Said"
                  loading="lazy"
                  width="280"
                  height="280"
                  decoding="async"
                  className="rounded-lg transition-all duration-1000 grayscale hover:grayscale-0 hover:scale-110 cursor-pointer"
                  src="/image.webp" // Replace with your actual image path
                />
              </div>
            </div>
          </div>
          <div className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
            <img
              alt="Hero"
              loading="lazy"
              width="1572"
              height="795"
              decoding="async"
              className="absolute top-0 -z-10"
              style={{ color: "transparent" }}
              src="/section.svg"
            />
            <div id="experience" className="flex justify-center my-5 lg:py-8">
              <div className="flex items-center">
                <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
                  Experiences
                </span>
                <span className="w-24 h-[2px] bg-[#1a1443]"></span>
              </div>
            </div>
            <div className="py-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                <div className="flex justify-center items-center">
                  <div className="w-full h-full">
                    <div className="w-[95%]">
                      <DotLottieReact
                        src="https://lottie.host/0dee8081-f866-4b63-835c-f6ed57bbb1cf/5tYvQe3QjI.lottie"
                        loop
                        autoplay
                        style={{ width: "600px" }}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex flex-col gap-6">
                    {/* Experience 1 */}
                    <div
                      className="glow-container-experience-1 glow-container"
                      style={{
                        "--gap": 32,
                        "--blur": 12,
                        "--spread": 80,
                        "--direction": "row",
                      }}
                    >
                      <article
                        className="glow-card glow-card-experience-1 h-fit cursor-pointer border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl hover:border-transparent w-full"
                        style={{ "--active": 0, "--start": 250.09381772749015 }}
                      >
                        <div className="glows"></div>
                        <div className="p-3 relative">
                          <img
                            alt="Hero"
                            loading="lazy"
                            width="1080"
                            height="200"
                            decoding="async"
                            className="absolute bottom-0 opacity-80"
                            style={{ color: "transparent" }}
                            src="/blur-23.svg"
                          />
                          <div className="flex justify-center">
                            <p className="text-xs sm:text-sm text-[#16f2b3]">
                              (Jan 2022 - Present)
                            </p>
                          </div>
                          <div className="flex items-center gap-x-8 px-3 py-5">
                            <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                              <svg
                                stroke="currentColor"
                                fill="currentColor"
                                strokeWidth="0"
                                viewBox="0 0 16 16"
                                height="36"
                                width="36"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M4 16s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H4Zm4-5.95a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
                                <path d="M2 1a2 2 0 0 0-2 2v9.5A1.5 1.5 0 0 0 1.5 14h.653a5.373 5.373 0 0 1 1.066-2H1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9h-2.219c.554.654.89 1.373 1.066 2h.653a1.5 1.5 0 0 0 1.5-1.5V3a2 2 0 0 0-2-2H2Z"></path>
                              </svg>
                            </div>
                            <div>
                              <p className="text-base sm:text-xl mb-2 font-medium uppercase">
                                Software Engineer I
                              </p>
                              <p className="text-sm sm:text-base">
                                Teton Private Ltd.
                              </p>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>

                    {/* Experience 2 */}
                    <div
                      className="glow-container-experience-2 glow-container"
                      style={{
                        "--gap": 32,
                        "--blur": 12,
                        "--spread": 80,
                        "--direction": "row",
                      }}
                    >
                      <article
                        className="glow-card glow-card-experience-2 h-fit cursor-pointer border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl hover:border-transparent w-full"
                        style={{ "--active": 0, "--start": 267.3419373545828 }}
                      >
                        <div className="glows"></div>
                        <div className="p-3 relative">
                          <img
                            alt="Hero"
                            loading="lazy"
                            width="1080"
                            height="200"
                            decoding="async"
                            className="absolute bottom-0 opacity-80"
                            style={{ color: "transparent" }}
                            src="/blur-23.svg"
                          />
                          <div className="flex justify-center">
                            <p className="text-xs sm:text-sm text-[#16f2b3]">
                              (Jun 2021 - Jan 2022)
                            </p>
                          </div>
                          <div className="flex items-center gap-x-8 px-3 py-5">
                            <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                              <svg
                                stroke="currentColor"
                                fill="currentColor"
                                strokeWidth="0"
                                viewBox="0 0 16 16"
                                height="36"
                                width="36"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M4 16s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H4Zm4-5.95a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
                                <path d="M2 1a2 2 0 0 0-2 2v9.5A1.5 1.5 0 0 0 1.5 14h.653a5.373 5.373 0 0 1 1.066-2H1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9h-2.219c.554.654.89 1.373 1.066 2h.653a1.5 1.5 0 0 0 1.5-1.5V3a2 2 0 0 0-2-2H2Z"></path>
                              </svg>
                            </div>
                            <div>
                              <p className="text-base sm:text-xl mb-2 font-medium uppercase">
                                FullStack Developer
                              </p>
                              <p className="text-sm sm:text-base">
                                Fiverr (freelance)
                              </p>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>

                    {/* Experience 3 */}
                    <div
                      className="glow-container-experience-3 glow-container"
                      style={{
                        "--gap": 32,
                        "--blur": 12,
                        "--spread": 80,
                        "--direction": "row",
                      }}
                    >
                      <article
                        className="glow-card glow-card-experience-3 h-fit cursor-pointer border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl hover:border-transparent w-full"
                        style={{ "--active": 0, "--start": 285.07039598379606 }}
                      >
                        <div className="glows"></div>
                        <div className="p-3 relative">
                          <img
                            alt="Hero"
                            loading="lazy"
                            width="1080"
                            height="200"
                            decoding="async"
                            className="absolute bottom-0 opacity-80"
                            style={{ color: "transparent" }}
                            src="/blur-23.svg"
                          />
                          <div className="flex justify-center">
                            <p className="text-xs sm:text-sm text-[#16f2b3]">
                              (Jan 2018 - Present)
                            </p>
                          </div>
                          <div className="flex items-center gap-x-8 px-3 py-5">
                            <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                              <svg
                                stroke="currentColor"
                                fill="currentColor"
                                strokeWidth="0"
                                viewBox="0 0 16 16"
                                height="36"
                                width="36"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M4 16s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H4Zm4-5.95a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
                                <path d="M2 1a2 2 0 0 0-2 2v9.5A1.5 1.5 0 0 0 1.5 14h.653a5.373 5.373 0 0 1 1.066-2H1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9h-2.219c.554.654.89 1.373 1.066 2h.653a1.5 1.5 0 0 0 1.5-1.5V3a2 2 0 0 0-2-2H2Z"></path>
                              </svg>
                            </div>
                            <div>
                              <p className="text-base sm:text-xl mb-2 font-medium uppercase">
                                Self Employed
                              </p>
                              <p className="text-sm sm:text-base">
                                Code and build something in everyday.
                              </p>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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

            <div className="w-full my-12 overflow-hidden">
              {/* First marquee (for infinite scroll effect) */}
              <Marquee speed={50} pauseOnHover gradient={false}>
                {skills.map((skill, index) => (
                  <SkillCards key={index} skill={skill} />
                ))}
              </Marquee>
            </div>
          </div>
          <Projects></Projects>

          <div className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
            <img
              alt="Hero"
              loading="lazy"
              width="1572"
              height="795"
              decoding="async"
              className="absolute top-0 -z-10"
              style={{ color: "transparent" }}
              src="/section.svg"
            />
            <div id="education" className="flex justify-center my-5 lg:py-8">
              <div className="flex items-center">
                <span className="w-24 h-[2px] bg-[#1a1443]"></span>
                <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
                  Educations
                </span>
                <span className="w-24 h-[2px] bg-[#1a1443]"></span>
              </div>
            </div>
            <div className="py-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                <div className="flex justify-center items-center">
                  <div className="w-full h-full">
                    <div className="w-[95%]">
                      <DotLottieReact
                        src="https://lottie.host/0dee8081-f866-4b63-835c-f6ed57bbb1cf/5tYvQe3QjI.lottie"
                        loop
                        autoplay
                        style={{ width: "600px" }}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex flex-col gap-6">
                    {/* Experience 1 */}
                    <div
                      className="glow-container-experience-1 glow-container"
                      style={{
                        "--gap": 32,
                        "--blur": 12,
                        "--spread": 80,
                        "--direction": "row",
                      }}
                    >
                      <article
                        className="glow-card glow-card-experience-1 h-fit cursor-pointer border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl hover:border-transparent w-full"
                        style={{ "--active": 0, "--start": 250.09381772749015 }}
                      >
                        <div className="glows"></div>
                        <div className="p-3 relative">
                          <img
                            alt="Hero"
                            loading="lazy"
                            width="1080"
                            height="200"
                            decoding="async"
                            className="absolute bottom-0 opacity-80"
                            style={{ color: "transparent" }}
                            src="/blur-23.svg"
                          />
                          <div className="flex justify-center">
                            <p className="text-xs sm:text-sm text-[#16f2b3]">
                              (Jan 2022 - Present)
                            </p>
                          </div>
                          <div className="flex items-center gap-x-8 px-3 py-5">
                            <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                              <svg
                                stroke="currentColor"
                                fill="currentColor"
                                strokeWidth="0"
                                viewBox="0 0 16 16"
                                height="36"
                                width="36"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M4 16s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H4Zm4-5.95a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
                                <path d="M2 1a2 2 0 0 0-2 2v9.5A1.5 1.5 0 0 0 1.5 14h.653a5.373 5.373 0 0 1 1.066-2H1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9h-2.219c.554.654.89 1.373 1.066 2h.653a1.5 1.5 0 0 0 1.5-1.5V3a2 2 0 0 0-2-2H2Z"></path>
                              </svg>
                            </div>
                            <div>
                              <p className="text-base sm:text-xl mb-2 font-medium uppercase">
                                Software Engineer I
                              </p>
                              <p className="text-sm sm:text-base">
                                Teton Private Ltd.
                              </p>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>

                    {/* Experience 2 */}
                    <div
                      className="glow-container-experience-2 glow-container"
                      style={{
                        "--gap": 32,
                        "--blur": 12,
                        "--spread": 80,
                        "--direction": "row",
                      }}
                    >
                      <article
                        className="glow-card glow-card-experience-2 h-fit cursor-pointer border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl hover:border-transparent w-full"
                        style={{ "--active": 0, "--start": 267.3419373545828 }}
                      >
                        <div className="glows"></div>
                        <div className="p-3 relative">
                          <img
                            alt="Hero"
                            loading="lazy"
                            width="1080"
                            height="200"
                            decoding="async"
                            className="absolute bottom-0 opacity-80"
                            style={{ color: "transparent" }}
                            src="/blur-23.svg"
                          />
                          <div className="flex justify-center">
                            <p className="text-xs sm:text-sm text-[#16f2b3]">
                              (Jun 2021 - Jan 2022)
                            </p>
                          </div>
                          <div className="flex items-center gap-x-8 px-3 py-5">
                            <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                              <svg
                                stroke="currentColor"
                                fill="currentColor"
                                strokeWidth="0"
                                viewBox="0 0 16 16"
                                height="36"
                                width="36"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M4 16s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H4Zm4-5.95a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
                                <path d="M2 1a2 2 0 0 0-2 2v9.5A1.5 1.5 0 0 0 1.5 14h.653a5.373 5.373 0 0 1 1.066-2H1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9h-2.219c.554.654.89 1.373 1.066 2h.653a1.5 1.5 0 0 0 1.5-1.5V3a2 2 0 0 0-2-2H2Z"></path>
                              </svg>
                            </div>
                            <div>
                              <p className="text-base sm:text-xl mb-2 font-medium uppercase">
                                FullStack Developer
                              </p>
                              <p className="text-sm sm:text-base">
                                Fiverr (freelance)
                              </p>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>

                    {/* Experience 3 */}
                    <div
                      className="glow-container-experience-3 glow-container"
                      style={{
                        "--gap": 32,
                        "--blur": 12,
                        "--spread": 80,
                        "--direction": "row",
                      }}
                    >
                      <article
                        className="glow-card glow-card-experience-3 h-fit cursor-pointer border border-[#2a2e5a] transition-all duration-300 relative bg-[#101123] text-gray-200 rounded-xl hover:border-transparent w-full"
                        style={{ "--active": 0, "--start": 285.07039598379606 }}
                      >
                        <div className="glows"></div>
                        <div className="p-3 relative">
                          <img
                            alt="Hero"
                            loading="lazy"
                            width="1080"
                            height="200"
                            decoding="async"
                            className="absolute bottom-0 opacity-80"
                            style={{ color: "transparent" }}
                            src="/blur-23.svg"
                          />
                          <div className="flex justify-center">
                            <p className="text-xs sm:text-sm text-[#16f2b3]">
                              (Jan 2018 - Present)
                            </p>
                          </div>
                          <div className="flex items-center gap-x-8 px-3 py-5">
                            <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                              <svg
                                stroke="currentColor"
                                fill="currentColor"
                                strokeWidth="0"
                                viewBox="0 0 16 16"
                                height="36"
                                width="36"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M4 16s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H4Zm4-5.95a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
                                <path d="M2 1a2 2 0 0 0-2 2v9.5A1.5 1.5 0 0 0 1.5 14h.653a5.373 5.373 0 0 1 1.066-2H1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9h-2.219c.554.654.89 1.373 1.066 2h.653a1.5 1.5 0 0 0 1.5-1.5V3a2 2 0 0 0-2-2H2Z"></path>
                              </svg>
                            </div>
                            <div>
                              <p className="text-base sm:text-xl mb-2 font-medium uppercase">
                                Self Employed
                              </p>
                              <p className="text-sm sm:text-base">
                                Code and build something in everyday.
                              </p>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Blog></Blog>
          <Contact></Contact>

        </div>
      </div>
    </>
  );
}

export default App;
