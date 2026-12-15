import React, { useState, useEffect, useRef } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { scrollToTop } from '../utils/scrollHelper';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    let rafId = null;

    const updateVisibility = () => {
      rafId = null;
      const shouldShow = window.scrollY > 400;
      if (visibleRef.current !== shouldShow) {
        visibleRef.current = shouldShow;
        setIsVisible(shouldShow);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateVisibility);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateVisibility();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleScrollToTop = () => {
    scrollToTop({ clearHash: true });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          key="scroll-to-top"
          type="button"
          onClick={handleScrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-[55] p-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-xl hover:shadow-pink-500/30 transition-shadow duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] cursor-pointer"
          aria-label="Scroll back to top"
        >
          <FiArrowUp size={22} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
