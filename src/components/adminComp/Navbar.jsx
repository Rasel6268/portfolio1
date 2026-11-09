import React, { useState } from 'react';
import { Link } from 'react-router';
import { FiHome, FiPieChart, FiFileText, FiMail, FiExternalLink, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('dashboard');

  const navLinks = [
    { id: 'dashboard', name: 'Dashboard', icon: <FiHome className="mr-2" />, path: '/admin/dashboard' },
    { id: 'portfolio', name: 'Projects', icon: <FiPieChart className="mr-2" />, path: '/admin/all-project' },
    { id: 'Blogs', name: 'Blogs', icon: <FiFileText className="mr-2" />, path: '/admin/blog-list' },
    { id: 'contact', name: 'Messages', icon: <FiMail className="mr-2" />, path: '/admin/contact' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>

          {/* Logo/Title */}
          <div className="flex items-center gap-3">
            <Link to="/admin/dashboard" className="text-xl md:text-2xl font-bold text-gray-900">
              Admin Dashboard
            </Link>
          </div>

          {/* Desktop Navigation Links - Center */}
            <nav className="hidden md:flex space-x-6" aria-label="Admin Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.path}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${activeLink === link.id
                      ? 'border-indigo-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    }`}
                  onClick={() => setActiveLink(link.id)}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* External Public Site Link */}
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs md:text-sm font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors"
                title="Open Live Portfolio"
              >
                <span>View Site</span>
                <FiExternalLink size={14} />
              </Link>
            </div>
        </div>

        {/* Mobile Navigation Links */}
        {isOpen && (
          <div className="md:hidden pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${activeLink === link.id
                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                    : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
                  }`}
                onClick={() => {
                  setActiveLink(link.id);
                  setIsOpen(false);
                }}
              >
                <div className="flex items-center">
                  {link.icon}
                  {link.name}
                </div>
              </Link>
            ))}
            <Link
              to="/"
              className="block pl-3 pr-4 py-2 text-base font-medium text-indigo-600"
              onClick={() => setIsOpen(false)}
            >
              <div className="flex items-center">
                <FiExternalLink className="mr-2" />
                View Public Site
              </div>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
