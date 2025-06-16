import React from 'react';

const Navbar = () => {
    return (
        <nav className="bg-transparent">
          <div className="flex items-center justify-between py-5 px-4 md:px-8">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/" className="text-[#16f2b3] text-3xl font-bold">
               WEB DEV WITH RASEL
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
    );
};

export default Navbar;