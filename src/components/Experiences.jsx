import React from 'react';
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Experiences = () => {
    return (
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
    );
};

export default Experiences;