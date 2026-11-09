import React from 'react';
import { FiClock, FiCode, FiTag, FiEye } from 'react-icons/fi';

const BlogCard = ({ blog }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {/* Featured Image */}
            {blog.imageUrl && (
                <div className="h-48 overflow-hidden">
                    <img
                        src={blog.imageUrl}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/600x400?text=Blog+Image';
                        }}
                    />
                </div>
            )}

            {/* Blog Content */}
            <div className="p-6">
                {/* Difficulty Level Badge */}
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${blog.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                    blog.difficulty === 'intermediate' ? 'bg-blue-100 text-blue-800' :
                        'bg-purple-100 text-purple-800'
                    }`}>
                    {blog.difficulty}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-800 mb-2 hover:text-blue-600 transition-colors">
                    {blog.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-2">
                    {blog.excerpt || (blog.content ? blog.content.substring(0, 150) + '...' : '')}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {blog.techStack?.map((tech, index) => (
                        <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Metadata */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                            <FiClock className="mr-1" /> {blog.readingTime || '5'} min read
                        </span>
                        <span className="flex items-center">
                            <FiCode className="mr-1" /> {blog.codeSnippets?.length || 0} snippets
                        </span>
                    </div>
                    <div className="flex items-center">
                        <FiEye className="mr-1" /> 1.2k
                    </div>
                </div>
            </div>

            {/* Footer with Tags */}
            {blog.tags && (
                <div className="px-6 py-3 bg-gray-50 border-t">
                    <div className="flex items-center">
                        <FiTag className="text-gray-400 mr-2" />
                        <div className="flex flex-wrap gap-2">
                            {blog.tags.split(',').map((tag, index) => (
                                <span key={index} className="text-xs text-gray-600 hover:text-blue-500">
                                    #{tag.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BlogCard;