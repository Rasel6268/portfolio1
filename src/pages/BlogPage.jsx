import React, { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "../components/Navbar";
import Blog from "../components/Blog";
import Contact from "../components/Contact";
import ScrollToTop from "../components/ScrollToTop";
import useSmoothScroll from "../hooks/useSmoothScroll";
import { scrollToTop } from "../utils/scrollHelper";

const BlogPage = () => {
  useSmoothScroll();

  useEffect(() => {
    scrollToTop({ immediate: true });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative text-white">
        <Navbar />
        <main
          id="main-content"
          className="relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] pt-6"
        >
          <Blog />
          <Contact />
        </main>
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
};

export default BlogPage;
