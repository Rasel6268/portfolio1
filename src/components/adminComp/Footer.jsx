import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4">About My Portfolio</h3>
            <p className="text-gray-400">
              A showcase of my professional work, skills, and achievements.
              This portfolio represents my journey as a full-stack developer and UI engineer.
            </p>
            <div className="flex space-x-4 mt-6">
                <a href="https://github.com/Rasel6268" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-gray-400 hover:text-white transition-colors">
                  <FaGithub className="h-6 w-6" />
                </a>
                  <a href="https://www.linkedin.com/in/webdebwithrasel" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-gray-400 hover:text-white transition-colors">
                    <FaLinkedin className="h-6 w-6" />
                  </a>
                    <a href="https://x.com/BMRasel88309067" target="_blank" rel="noopener noreferrer" aria-label="Twitter Profile" className="text-gray-400 hover:text-white transition-colors">
                      <FaTwitter className="h-6 w-6" />
                    </a>
                      <a href="mailto:bmrasel626825@gmail.com" aria-label="Email Me" className="text-gray-400 hover:text-white transition-colors">
                        <FaEnvelope className="h-6 w-6" />
                      </a>
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div>
                    <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                      <li>
                        <a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a>
                      </li>
                      <li>
                        <a href="/#projects" className="text-gray-400 hover:text-white transition-colors">Projects</a>
                      </li>
                      <li>
                        <a href="/#skills" className="text-gray-400 hover:text-white transition-colors">Skills</a>
                      </li>
                      <li>
                        <a href="/#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
                      </li>
                    </ul>
                  </div>

                  {/* Contact Info */}
                  <div>
                    <h3 className="text-xl font-bold mb-4">Get In Touch</h3>
                    <address className="not-italic text-gray-400">
                      <p className="mb-2">Paltan China Town, Naya Paltan</p>
                      <p className="mb-2">Dhaka - 1000, Bangladesh</p>
                      <p className="mb-2">Phone: +8801822999001</p>
                      <p>
                        Email: <a href="mailto:bmrasel626825@gmail.com" className="hover:text-white transition-colors">bmrasel626825@gmail.com</a>
                      </p>
                    </address>
                  </div>
                </div>

                {/* Copyright and Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
                  <p className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Md. Rasel Hossin Emeli. All rights reserved.
                  </p>
                  <div className="mt-4 md:mt-0 flex space-x-6">
                    <a href="/" className="text-gray-500 hover:text-white text-sm transition-colors">Portfolio</a>
                    <a href="/blog" className="text-gray-500 hover:text-white text-sm transition-colors">Blog</a>
                    <a href="/sitemap.xml" className="text-gray-500 hover:text-white text-sm transition-colors">Sitemap</a>
                  </div>
                </div>
            </div>
          </footer>
          );
};

          export default Footer;
