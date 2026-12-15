import React, { useState } from "react";
import { Link, useLocation } from "react-router";
import { FiHeart, FiMessageSquare, FiClock, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { refreshSmoothScroll } from "../utils/scrollHelper";

const Blog = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const location = useLocation();
  const isBlogPage = location.pathname === "/blog" || location.pathname === "/blogs";

  const blogs = [
    {
      id: 1,
      title: "How does ChatGPT generate human-like text?",
      excerpt: "ChatGPT, developed by OpenAI, is a cutting-edge language model that has made a significant impact in natural language processing and modern AI workflows...",
      date: "2 years ago",
      readTime: "3 Min Read",
      likes: 20,
      comments: 2,
      url: "https://dev.to",
      category: "AI",
      image: "https://images.unsplash.com/photo-1649255214972-2af107d9a26c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Build an awesome GitHub developer portfolio",
      excerpt: "In the software development world, it's crucial to effectively present your work alongside clean code, clear documentation, and intuitive demos...",
      date: "9 months ago",
      readTime: "2 Min Read",
      likes: 155,
      comments: 28,
      url: "https://dev.to",
      category: "Development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Asynchronous programming in JavaScript",
      excerpt: "JavaScript, being a single-threaded language, processes tasks efficiently using the Event Loop, Promises, and async/await for smooth concurrent operations...",
      date: "2 years ago",
      readTime: "3 Min Read",
      likes: 7,
      comments: 0,
      url: "https://dev.to",
      category: "JavaScript",
      image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      title: "Understanding Scope in JavaScript",
      excerpt: "JavaScript scope determines the accessibility of variables, functions, and objects in different parts of your code during runtime...",
      date: "9 months ago",
      readTime: "2 Min Read",
      likes: 5,
      comments: 0,
      url: "https://dev.to",
      category: "JavaScript",
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      title: "Git Cheatsheet that will make you a master in Git",
      excerpt: "Essential Git commands and best practices every developer should know for branching, rebasing, resolving merge conflicts, and team collaboration...",
      date: "2 years ago",
      readTime: "5 Min Read",
      likes: 16,
      comments: 0,
      url: "https://dev.to",
      category: "Tools",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      title: "Closures and Lexical Scope in JavaScript with Examples",
      excerpt: "A deep dive into how closures work in JavaScript, practical use cases for data privacy, and common pitfalls to avoid in performance...",
      date: "2 years ago",
      readTime: "2 Min Read",
      likes: 7,
      comments: 0,
      url: "https://dev.to",
      category: "JavaScript",
      image: "https://images.unsplash.com/photo-1542903660-eedba2cda473?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const categories = ['All', ...new Set(blogs.map(blog => blog.category))];

  const filteredBlogs = activeFilter === 'All'
    ? blogs
    : blogs.filter(blog => blog.category === activeFilter);

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    requestAnimationFrame(refreshSmoothScroll);
  };

  return (
    <section
      id="blogs"
      className="relative z-20 border-t my-12 lg:my-24 border-[#25213b] scroll-mt-24"
      aria-label="Blog Articles"
    >
      {/* Background effect */}
      <div
        className="w-[220px] h-[220px] rounded-full absolute top-0 left-[42%] -translate-x-1/2 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(167, 139, 250, 0.18) 0%, rgba(167, 139, 250, 0) 70%)",
        }}
        aria-hidden="true"
      />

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
              initial={{ scale: 0.92, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md mx-3 font-semibold"
            >
              My Blogs
            </motion.span>
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-gray-400 text-center max-w-2xl px-4"
          >
            Thoughts, tutorials and insights about web development and technology.
          </motion.p>
        </div>
      </div>

      {/* Filter buttons with motion */}
      <motion.div
        className="flex flex-wrap justify-center gap-3 mb-8 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.35 }}
      >
        {categories.map(category => (
          <motion.button
            key={category}
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleFilterChange(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
              activeFilter === category
                ? 'bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg'
                : 'bg-[#1a1443] text-gray-300 hover:bg-[#25213b]'
            }`}
          >
            {category}
          </motion.button>
        ))}
      </motion.div>

      {/* Blogs grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10 px-4"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
      >
        {filteredBlogs.map((blog) => (
          <motion.div
            key={blog.id}
            variants={item}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className="border border-[#1d293a] hover:border-[#464c6a] transition-[border-color,box-shadow] duration-200 bg-[#1b203e] rounded-lg relative group overflow-hidden shadow-lg flex flex-col justify-between"
          >
            <div>
              {/* Image with overlay */}
              <div className="h-44 lg:h-52 w-full overflow-hidden relative bg-[#10132b]">
                <img
                  src={blog.image}
                  alt={blog.title}
                  width={400}
                  height={220}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/section.svg";
                  }}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-bold text-lg">{blog.title}</h3>
                    <p className="text-gray-300 text-sm line-clamp-2">{blog.excerpt}</p>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="flex items-center text-xs text-[#16f2b3]">
                    <FiClock className="mr-1" aria-hidden="true" />
                    {blog.date}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-[#16f2b3]">
                    <span className="flex items-center">
                      <FiHeart className="mr-1" aria-hidden="true" />
                      {blog.likes}
                    </span>
                    {blog.comments > 0 && (
                      <span className="flex items-center">
                        <FiMessageSquare className="mr-1" aria-hidden="true" />
                        {blog.comments}
                      </span>
                    )}
                  </div>
                </div>

                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={blog.url}
                  className="focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
                >
                  <h3 className="my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-400 line-clamp-2 transition-colors">
                    {blog.title}
                  </h3>
                </a>
                
                <p className="mb-3 text-xs text-[#16f2b3]">{blog.readTime}</p>
                
                <p className="text-sm text-[#d3d8e8] pb-3 line-clamp-3">
                  {blog.excerpt}
                </p>
              </div>
            </div>

            <div className="p-4 pt-0">
              {/* Read more button */}
              <a
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1 rounded bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-2 text-center text-xs font-semibold text-white hover:shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                aria-label={`Read article: ${blog.title}`}
              >
                <span>Read Article</span>
                <FiArrowRight aria-hidden="true" />
              </a>
            </div>

            {/* Category badge */}
            <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2.5 py-1 rounded backdrop-blur-sm border border-white/10">
              {blog.category}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty state */}
      {filteredBlogs.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-gray-400">No blogs found in this category.</p>
        </motion.div>
      )}

      {/* View more button */}
      {!isBlogPage && filteredBlogs.length > 0 && (
        <motion.div
          className="flex justify-center mt-8 lg:mt-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35 }}
        >
          <Link
            className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-center text-sm font-semibold text-white hover:shadow-lg transition-[gap,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            to="/blog"
          >
            <span>View All Articles</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </motion.div>
      )}
    </section>
  );
};

export default Blog;
