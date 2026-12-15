import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { FiMenu, FiX } from 'react-icons/fi';
import { getNavbarHeight, scrollToSection, scrollToTop } from '../utils/scrollHelper';

const NAV_LINKS = [
  { name: 'ABOUT', href: '/#about', targetId: 'about' },
  { name: 'EXPERIENCE', href: '/#experience', targetId: 'experience' },
  { name: 'SKILLS', href: '/#skills', targetId: 'skills' },
  { name: 'PROJECTS', href: '/#projects', targetId: 'projects' },
  { name: 'EDUCATION', href: '/#education', targetId: 'education' },
  { name: 'CONTACT', href: '/#contact', targetId: 'contact' },
];

const SECTION_IDS = [
  'contact',
  'portfolio',
  'education',
  'projects',
  'skills',
  'experience',
  'about',
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/' || location.pathname === '';
  const activeRef = useRef('');

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // rAF-throttled ScrollSpy using getBoundingClientRect (zero forced reflow loops)
  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 16);

      if (!isHomePage) {
        return;
      }

      if (scrollY < 180) {
        if (activeRef.current !== '') {
          activeRef.current = '';
          setActiveSection('');
        }
        return;
      }

      // Highlight final section when scrolled near the bottom of the document
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        if (activeRef.current !== 'contact') {
          activeRef.current = 'contact';
          setActiveSection('contact');
        }
        return;
      }

      const threshold = getNavbarHeight() + 96;
      let nextActive = '';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          nextActive = id === 'portfolio' ? 'projects' : id;
          break;
        }
      }

      if (activeRef.current !== nextActive) {
        activeRef.current = nextActive;
        setActiveSection(nextActive);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrollState);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [isHomePage]);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    closeMenu();

    if (isHomePage) {
      scrollToSection(link.targetId);
      activeRef.current = link.targetId;
      setActiveSection(link.targetId);
    } else if (link.targetId === 'contact' && document.getElementById('contact')) {
      scrollToSection(link.targetId);
      activeRef.current = link.targetId;
      setActiveSection(link.targetId);
    } else {
      navigate(`/#${link.targetId}`);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    closeMenu();

    if (isHomePage) {
      scrollToTop({ clearHash: true });
      activeRef.current = '';
      setActiveSection('');
    } else {
      navigate('/');
    }
  };

  return (
    <nav
      className={`sticky top-0 z-[60] w-full transition-[background-color,border-color,box-shadow] duration-300 backdrop-blur-md border-b ${
        isScrolled
          ? 'bg-[#0d1224]/92 border-[#25213b]/70 shadow-lg shadow-[#070a16]/40'
          : 'bg-[#0d1224]/75 border-[#25213b]/30'
      }`}
      aria-label="Main Navigation"
    >
      {/* Skip to Content for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:bg-[#1a1443] focus:text-[#16f2b3] focus:rounded-md focus:outline-none focus:ring-2 focus:ring-[#16f2b3]"
      >
        Skip to content
      </a>

      <div
        data-navbar-bar
        className="flex items-center justify-between py-4 px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] mx-auto"
      >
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
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="navbar-menu"
          >
            {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex md:flex-row md:items-center md:space-x-6 text-sm">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.targetId;
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`block px-3 py-2 transition-colors duration-200 font-medium cursor-pointer rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 relative ${
                    isActive
                      ? 'text-[#16f2b3] font-semibold'
                      : 'text-gray-300 hover:text-pink-500'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#16f2b3] to-pink-500 rounded-full" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile Navigation Drawer — overlay positioned so opening/closing causes zero layout shift */}
      <div
        id="navbar-menu"
        className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-[#0d1224]/98 backdrop-blur-lg border-b border-[#25213b] px-6 shadow-2xl ${
          isOpen
            ? 'max-h-[26rem] py-4 opacity-100 pointer-events-auto'
            : 'max-h-0 py-0 opacity-0 pointer-events-none border-b-0'
        }`}
      >
        <ul className="flex flex-col space-y-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.targetId;
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`block px-4 py-2.5 transition-colors duration-200 rounded-lg text-sm font-medium cursor-pointer ${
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
