import React, { useState } from 'react';
import { Link } from 'react-router';
import { FiMail, FiHome, FiPieChart, FiFileText, FiSettings, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('dashboard');

  const navLinks = [
    { id: 'dashboard', name: 'Dashboard', icon: <FiHome className="mr-2" />, path: '/admin/dashboard' },
    { id: 'portfolio', name: 'Project', icon: <FiPieChart className="mr-2" />, path: '/admin/all-project' },
    { id: 'Blogs', name: 'Blogs', icon: <FiFileText className="mr-2" />, path: '/admin/blog-list' },
    { id: 'contact', name: 'Contact', icon: <FiSettings className="mr-2" />, path: '/admin/contact' },
    { id: 'settings', name: 'Settings', icon: <FiSettings className="mr-2" />, path: '/settings' }
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
          
          {/* Logo/Title */}
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">Portfolio Dashboard</h1>
          
          {/* Desktop Navigation Links - Center */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                  activeLink === link.id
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
          
          {/* User controls */}
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <FiMail className="h-5 w-5 text-gray-500" />
            </button>
            <div className="relative">
              <img
                className="h-8 w-8 rounded-full"
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="User profile"
              />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-green-400 ring-2 ring-white"></span>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation Links */}
        {isOpen && (
          <div className="md:hidden pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.path}
                className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                  activeLink === link.id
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
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;