import React, { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: 'ABOUT', href: '/#about', targetId: 'about' },
    { name: 'EXPERIENCE', href: '/#experience', targetId: 'experience' },
    { name: 'SKILLS', href: '/#skills', targetId: 'skills' },
    { name: 'EDUCATION', href: '/#education', targetId: 'education' },
    { name: 'BLOGS', href: '/#blogs', targetId: 'blogs' },
    { name: 'PROJECTS', href: '/#projects', targetId: 'projects' },
    { name: 'CONTACT', href: '/#contact', targetId: 'contact' },
  ];

  // ScrollSpy to highlight active section in navbar as user scrolls
  useEffect(() => {
    if (window.location.pathname !== '/' && window.location.pathname !== '') {
      return;
    }

    const handleScroll = () => {
      const sectionIds = ['contact', 'blogs', 'portfolio', 'projects', 'education', 'skills', 'experience', 'about'];
      const scrollPosition = window.scrollY + 140;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          // Map portfolio section to projects if applicable
          setActiveSection(id === 'portfolio' ? 'projects' : id);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, link) => {
    closeMenu();
    if (window.location.pathname === '/' || window.location.pathname === '') {
      const element = document.getElementById(link.targetId);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', `#${link.targetId}`);
        setActiveSection(link.targetId);
      }
    }
  };

  const handleLogoClick = (e) => {
    closeMenu();
    if (window.location.pathname === '/' || window.location.pathname === '') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', '/');
      setActiveSection('');
    }
  };

  return (
    <nav className="bg-transparent relative z-50 sticky top-0 backdrop-blur-md bg-[#0d1224]/85 border-b border-[#25213b]/30" aria-label="Main Navigation">
      {/* Skip to Content for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1a1443] focus:text-[#16f2b3] focus:rounded-md focus:outline-none focus:ring-2 focus:ring-[#16f2b3]"
      >
        Skip to content
      </a>

      <div className="flex items-center justify-between py-4 px-4 md:px-8 max-w-[92rem] mx-auto">
        {/* Logo */}
        <div className="flex items-center">
          <a
            href="/"
            onClick={handleLogoClick}
            className="text-[#16f2b3] text-3xl font-bold tracking-wider hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded cursor-pointer"
            aria-label="Rasel Hossin - Home"
          >
            RHA
          </a>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={toggleMenu}
            className="p-2 text-white hover:text-[#16f2b3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded-lg transition-colors cursor-pointer"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="navbar-menu"
          >
            {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex md:flex-row md:items-center md:space-x-6 text-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.targetId;
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`block px-3 py-2 transition-all duration-200 font-medium cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 relative ${
                    isActive
                      ? 'text-[#16f2b3] font-semibold'
                      : 'text-gray-300 hover:text-pink-500'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#16f2b3] to-pink-500 rounded-full"></span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="navbar-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#0d1224]/95 backdrop-blur-md border-b border-[#25213b] px-4 ${
          isOpen ? 'max-h-96 py-4 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col space-y-3">
          {navLinks.map((link) => {
            const isActive = activeSection === link.targetId;
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`block px-4 py-2 transition-colors duration-200 rounded-lg text-sm font-medium cursor-pointer ${
                    isActive
                      ? 'text-[#16f2b3] bg-[#1a1443] font-semibold'
                      : 'text-white hover:text-pink-500 hover:bg-[#1a1443]/50'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.name}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
