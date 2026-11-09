import React from "react";
import Navbar from "../components/Navbar";
import Blog from "../components/Blog";
import Contact from "../components/Contact";

const BlogPage = () => {
  return (
    <div className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
      <Navbar />
      <main className="pt-6">
        <Blog />
        <Contact />
      </main>
    </div>
  );
};

export default BlogPage;

