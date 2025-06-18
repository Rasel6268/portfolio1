import React, { useState } from "react";
import { FiHeart, FiMessageSquare, FiClock, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";

const Blog = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredBlog, setHoveredBlog] = useState(null);

  const blogs = [
    {
      id: 1,
      title: "How does ChatGPT generate human-like text?",
      excerpt: "ChatGPT, developed by OpenAI, is a cutting-edge language model that has made a significant impact in...",
      date: "2 years ago",
      readTime: "3 Min Read",
      likes: 20,
      comments: 2,
      url: "https://dev.to/said7388/how-does-chatgpt-generate-human-like-text-4h07",
      category: "AI",
      image: "https://images.unsplash.com/photo-1649255214972-2af107d9a26c"
    },
    {
      id: 2,
      title: "Build an awesome GitHub developer portfolio",
      excerpt: "In the software development world, it's crucial to effectively present your work alongside the code...",
      date: "9 months ago",
      readTime: "2 Min Read",
      likes: 155,
      comments: 28,
      url: "https://dev.to/said7388/build-an-awesome-github-developer-portfolio-54ka",
      category: "Development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
    },
    {
      id: 3,
      title: "Asynchronous programming in Javascript",
      excerpt: "JavaScript, being a single-threaded language, can only process one task at a time. This can result in...",
      date: "2 years ago",
      readTime: "3 Min Read",
      likes: 7,
      comments: 0,
      url: "https://dev.to/said7388/asynchronous-programming-in-javascript-4mep",
      category: "JavaScript",
      image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a"
    },
    {
      id: 4,
      title: "Scope in Javascript",
      excerpt: "JavaScript, renowned for its versatility, stands as a pivotal language in the realm of web...",
      date: "9 months ago",
      readTime: "2 Min Read",
      likes: 5,
      comments: 0,
      url: "https://dev.to/said7388/scop-in-javascript-1fjc",
      category: "JavaScript",
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479"
    },
    {
      id: 5,
      title: "Git Cheatsheet that will make you a master in Git",
      excerpt: "Introduction to Git. Git is a widely used version control system that allows developers to...",
      date: "2 years ago",
      readTime: "5 Min Read",
      likes: 16,
      comments: 0,
      url: "https://dev.to/said7388/git-cheatsheet-that-will-make-you-a-master-in-git-11l4",
      category: "Tools",
      image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2"
    },
    {
      id: 6,
      title: "Scope in Javascript with example",
      excerpt: "JavaScript is a powerful and versatile programming language that is widely used for web development...",
      date: "2 years ago",
      readTime: "2 Min Read",
      likes: 7,
      comments: 0,
      url: "https://dev.to/said7388/scop-in-javascript-with-example-2doe",
      category: "JavaScript",
      image: "https://images.unsplash.com/photo-1542903660-eedba2cda473"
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

  return (
    <div
      id="blogs"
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
              My Blogs
            </motion.span>
            <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-400 text-center max-w-2xl"
          >
            Thoughts, tutorials and insights about web development and technology.
          </motion.p>
        </div>
      </div>

      {/* Filter buttons with motion */}
      <motion.div 
        className="flex flex-wrap justify-center gap-3 mb-8 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {categories.map(category => (
          <motion.button
            key={category}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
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
        animate="show"
      >
        {filteredBlogs.map((blog) => (
          <motion.div
            key={blog.id}
            variants={item}
            whileHover={{ y: -5 }}
            onMouseEnter={() => setHoveredBlog(blog.id)}
            onMouseLeave={() => setHoveredBlog(null)}
            className="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-300 bg-[#1b203e] rounded-lg relative group overflow-hidden shadow-lg"
          >
            {/* Image with overlay */}
            <div className="h-44 lg:h-52 w-full cursor-pointer overflow-hidden relative">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4`}>
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-lg">{blog.title}</h3>
                  <p className="text-gray-300 text-sm line-clamp-2">{blog.excerpt}</p>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="flex items-center text-xs text-[#16f2b3]">
                  <FiClock className="mr-1" />
                  {blog.date}
                </span>
                <div className="flex items-center gap-3 text-xs text-[#16f2b3]">
                  <span className="flex items-center">
                    <FiHeart className="mr-1" />
                    {blog.likes}
                  </span>
                  {blog.comments > 0 && (
                    <span className="flex items-center">
                      <FiMessageSquare className="mr-1" />
                      {blog.comments}
                    </span>
                  )}
                </div>
              </div>

              <a
                target="_blank"
                rel="noopener noreferrer"
                href={blog.url}
              >
                <h3 className="my-2 lg:my-3 cursor-pointer text-lg text-white sm:text-xl font-medium hover:text-violet-500 line-clamp-2">
                  {blog.title}
                </h3>
              </a>
              
              <p className="mb-3 text-sm text-[#16f2b3]">{blog.readTime}</p>
              
              <p className="text-sm lg:text-base text-[#d3d8e8] pb-3 lg:pb-6 line-clamp-3">
                {blog.excerpt}
              </p>

              {/* Read more button */}
              <a
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1 rounded bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-2 text-center text-xs font-medium text-white hover:shadow-lg transition-all"
              >
                <span>Read Article</span>
                <FiArrowRight />
              </a>
            </div>

            {/* Category badge */}
            <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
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
      {filteredBlogs.length > 0 && (
        <motion.div 
          className="flex justify-center mt-8 lg:mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <a
            className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-center text-sm font-medium text-white hover:shadow-lg transition-all"
            href="/blog"
          >
            <span>View More Articles</span>
            <FiArrowRight />
          </a>
        </motion.div>
      )}
    </div>
  );
};

export default Blog;