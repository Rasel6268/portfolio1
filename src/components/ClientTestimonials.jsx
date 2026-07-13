import React, { useState, useEffect, useRef } from "react";
import { FiPlay, FiPause, FiChevronLeft, FiChevronRight, FiUser } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const ClientTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [direction, setDirection] = useState(0);
  const autoPlayTimeout = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      videoUrl: "https://www.youtube.com/embed/AF3XJT9YKpM?si=FzOTqoQiJSc26iSu",
      thumbnail: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e",
      testimonial: "Working with this team has been absolutely transformative for our business. Their attention to detail and commitment to excellence is unmatched.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Manager, InnovateLab",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
      testimonial: "The quality of work delivered exceeded our expectations. They truly understand the importance of user experience and modern design principles.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Founder, CreativeSpace",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
      testimonial: "Exceptional service and outstanding results. They took our vision and brought it to life in ways we couldn't have imagined.",
      rating: 4
    },
    {
      id: 4,
      name: "David Kim",
      role: "CTO, FutureWave",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      testimonial: "A game-changer for our business. The team's expertise in modern web development has given us a significant competitive advantage.",
      rating: 5
    }
  ];

  // Clear any existing timeout
  const clearAutoPlay = () => {
    if (autoPlayTimeout.current) {
      clearTimeout(autoPlayTimeout.current);
      autoPlayTimeout.current = null;
    }
  };

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      clearAutoPlay();
      autoPlayTimeout.current = setTimeout(() => {
        setDirection(1);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
      }, 5000);
    } else {
      clearAutoPlay();
    }

    return () => clearAutoPlay();
  }, [currentIndex, isPlaying, testimonials.length]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    // Stop autoplay when user manually navigates
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    // Stop autoplay when user manually navigates
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    // Stop autoplay when user manually navigates
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // If turning on autoplay, reset the timer
    if (!isPlaying) {
      clearAutoPlay();
    }
  };

  // Animation variants
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.3
      }
    })
  };

  return (
    <div
      id="testimonials"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      {/* Background effect */}
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20"></div>

      {/* Section divider */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full"></div>
        </div>
      </div>

      {/* Section header */}
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex flex-col items-center">
          <div className="flex items-center">
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
            <motion.span 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md mx-3"
            >
              Client Testimonials
            </motion.span>
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-400 text-center max-w-2xl"
          >
            Hear what our clients have to say about their experience working with us.
          </motion.p>
        </div>
      </div>

      {/* Testimonial slider */}
      <div className="relative max-w-5xl mx-auto px-4">
        <div className="relative bg-[#1b203e] rounded-2xl overflow-hidden border border-[#1d293a] shadow-2xl">
          <div className="relative h-[400px] md:h-[450px] lg:h-[500px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0"
                onMouseEnter={() => setHoveredCard(currentIndex)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                  {/* Video/Image section */}
                  <div className="relative h-48 md:h-full overflow-hidden bg-black/30">
                    {hoveredCard === currentIndex ? (
                      // Show video when hovered
                      <iframe
                        src={testimonials[currentIndex].videoUrl}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={`${testimonials[currentIndex].name}'s testimonial`}
                      ></iframe>
                    ) : (
                      // Show thumbnail with play overlay
                      <div className="relative w-full h-full cursor-pointer group">
                        <img
                          src={testimonials[currentIndex].thumbnail}
                          alt={testimonials[currentIndex].name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover:bg-black/30 transition-all duration-300">
                          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-violet-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <FiPlay className="w-6 h-6 text-white ml-1" />
                          </div>
                        </div>
                        <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                          <span className="text-white text-xs">Hover to play video</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Testimonial content */}
                  <div className="p-6 md:p-8 flex flex-col justify-center bg-[#1b203e]">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">
                        {testimonials[currentIndex].name.charAt(0)}
                      </div>
                      <div className="ml-3">
                        <h3 className="text-white font-semibold text-lg">
                          {testimonials[currentIndex].name}
                        </h3>
                        <p className="text-[#16f2b3] text-sm">
                          {testimonials[currentIndex].role}
                        </p>
                      </div>
                    </div>

                    <div className="flex mb-3">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${
                            i < testimonials[currentIndex].rating
                              ? 'text-yellow-400'
                              : 'text-gray-600'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    <blockquote className="text-gray-300 text-sm md:text-base leading-relaxed italic">
                      "{testimonials[currentIndex].testimonial}"
                    </blockquote>

                    <div className="mt-4 flex items-center text-xs text-gray-400">
                      <FiUser className="mr-1" />
                      <span>Satisfied Client</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation controls */}
          <div className="absolute top-1/2 left-2 -translate-y-1/2 flex flex-col gap-2">
            <button
              onClick={prevSlide}
              className="bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft size={20} />
            </button>
          </div>

          <div className="absolute top-1/2 right-2 -translate-y-1/2 flex flex-col gap-2">
            <button
              onClick={nextSlide}
              className="bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
              aria-label="Next testimonial"
            >
              <FiChevronRight size={20} />
            </button>
          </div>

          {/* Bottom controls */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
            {/* Dots indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-gradient-to-r from-pink-500 to-violet-600 w-6'
                      : 'bg-gray-500 hover:bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <div className="w-px h-4 bg-gray-500"></div>
            
            {/* Play/Pause button */}
            <button
              onClick={togglePlay}
              className="text-white hover:text-[#16f2b3] transition-colors"
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              {isPlaying ? <FiPause size={16} /> : <FiPlay size={16} />}
            </button>
            
            <div className="w-px h-4 bg-gray-500"></div>
            
            {/* Slide counter */}
            <span className="text-white text-xs">
              {currentIndex + 1} / {testimonials.length}
            </span>

            {/* Show autoplay status */}
            <div className="hidden sm:block">
              <span className={`text-xs ${isPlaying ? 'text-green-400' : 'text-gray-400'}`}>
                {isPlaying ? '● Auto' : '○ Paused'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* View more button */}
      <motion.div 
        className="flex justify-center mt-8 lg:mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <a
          className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-center text-sm font-medium text-white hover:shadow-lg transition-all"
          href="/testimonials"
        >
          <span>Watch All Testimonials</span>
          <FiChevronRight />
        </a>
      </motion.div>
    </div>
  );
};

export default ClientTestimonials;