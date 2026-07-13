import React from "react";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";

const TrustedCompanies = () => {
  // Company data with icons and names
  const companies = [
    {
      id: 1,
      name: "Trip Satisfy LTD",
      icon: "https://res.cloudinary.com/doumlnejx/image/upload/v1783943143/images_1_nzqomy.png",
    },
    {
      id: 2,
      name: "Discount Store",
      icon: "https://res.cloudinary.com/dlaeg7qjm/image/upload/v1781945287/ChatGPT_Image_Jun_20_2026_02_38_14_PM_af2ts8.png",
    },
    {
      id: 2,
      name: "Raipur Club",
      icon: "https://res.cloudinary.com/doumlnejx/image/upload/v1783944153/ChatGPT_Image_Jul_13_2026_06_01_01_PM_1_izgbqk.png",
    },
  ];

  return (
    <div className="relative z-50 border-t border-b my-12 lg:my-24 border-[#25213b] py-8 lg:py-12">
      {/* Background effects */}
      <div className="w-[150px] h-[150px] bg-violet-100 rounded-full absolute -left-20 top-1/2 -translate-y-1/2 filter blur-3xl opacity-10"></div>
      <div className="w-[150px] h-[150px] bg-pink-100 rounded-full absolute -right-20 top-1/2 -translate-y-1/2 filter blur-3xl opacity-10"></div>

      {/* Section header */}
      <div className="flex justify-center mb-8 lg:mb-12">
        <div className="flex flex-col items-center">
          <div className="flex items-center">
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
            <motion.span
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md mx-3"
            >
              Trusted By
            </motion.span>
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-400 text-center max-w-2xl"
          >
            Leading companies that have partnered with me for their digital
            transformation
          </motion.p>
        </div>
      </div>

      {/* Marquee container with react-fast-marquee */}
      <div className="relative">
        <Marquee
          gradient={false}
          speed={60}
          pauseOnHover={true}
          delay={0}
          loop={0}
          className="py-4"
        >
          {companies.map((company) => {
            const IconComponent = company.icon;

            return (
              <div
                key={company.id}
                className="flex flex-col items-center justify-center mx-6 md:mx-8 group cursor-pointer"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-600 rounded-lg blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <div className="relative w-32 h-20 md:w-40 md:h-24 flex items-center justify-center border border-[#25213b] rounded-lg bg-[#ada1fc] group-hover:border-violet-500 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-violet-500/20 px-4">
                    <img
                      src={company.icon}
                      alt={company.name}
                      className="w-full h-12 md:h-16 object-contain transition-all duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>
                <span className="mt-2 text-xs md:text-sm text-gray-400 group-hover:text-white transition-colors duration-300">
                  {company.name}
                </span>
              </div>
            );
          })}
        </Marquee>
      </div>

      {/* Stats section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto px-4"
      >
        <div className="bg-[#1a1443] rounded-lg p-4 text-center border border-[#25213b] hover:border-violet-500 transition-all duration-300">
          <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600">
            50+
          </h3>
          <p className="text-gray-400 text-xs md:text-sm mt-1">Happy Clients</p>
        </div>
        <div className="bg-[#1a1443] rounded-lg p-4 text-center border border-[#25213b] hover:border-violet-500 transition-all duration-300">
          <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600">
            100+
          </h3>
          <p className="text-gray-400 text-xs md:text-sm mt-1">
            Projects Delivered
          </p>
        </div>
        <div className="bg-[#1a1443] rounded-lg p-4 text-center border border-[#25213b] hover:border-violet-500 transition-all duration-300">
          <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600">
            4.9
          </h3>
          <p className="text-gray-400 text-xs md:text-sm mt-1">
            Average Rating
          </p>
        </div>
        <div className="bg-[#1a1443] rounded-lg p-4 text-center border border-[#25213b] hover:border-violet-500 transition-all duration-300">
          <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600">
            5+
          </h3>
          <p className="text-gray-400 text-xs md:text-sm mt-1">
            Years Experience
          </p>
        </div>
      </motion.div>

      {/* Trust badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center mt-8"
      >
        <div className="flex items-center gap-2 bg-[#1a1443] px-6 py-3 rounded-full border border-[#25213b]">
          <span className="text-yellow-400 text-lg">★</span>
          <span className="text-white text-sm font-medium">
            Trusted by Industry Leaders
          </span>
          <span className="text-yellow-400 text-lg">★</span>
        </div>
      </motion.div>
    </div>
  );
};

export default TrustedCompanies;
