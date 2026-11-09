import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/api';
import { FiCode, FiGitBranch, FiCpu, FiTag, FiAlertTriangle, FiImage, FiLink } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Blogs = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [codeSnippets, setCodeSnippets] = useState([{ language: 'javascript', content: '' }]);
  const [techStack, setTechStack] = useState([]);
  const [newTech, setNewTech] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const addCodeSnippet = () => {
    setCodeSnippets([...codeSnippets, { language: 'javascript', content: '' }]);
  };

  const addTechStack = () => {
    if (newTech && !techStack.includes(newTech)) {
      setTechStack([...techStack, newTech]);
      setNewTech('');
    }
  };

  const onSubmit = (data) => {
    const finalData = {
      ...data,
      techStack,
      codeSnippets,
      imageUrl,
      postType: 'programming'
    };
    console.log('Submitting:', finalData);
    // Add your API call here
    api.post("/add-blog", finalData)
    .then(()=> {
        toast.success("Blog created successfully!")
    })
    .catch(err=> {
        toast.error(err.message || "Failed to create blog")
    })
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gray-50 rounded-lg my-5">
      <h1 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
        <FiCode className="mr-2" /> New Programming Blog
      </h1>
      <p className="text-gray-600 mb-6">Share your technical knowledge with the developer community</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Title & Slug */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title* <span className="text-xs text-gray-500">(e.g. "React Hooks Best Practices")</span>
            </label>
            <input
              {...register("title", { required: "Title is required" })}
              className={`w-full px-4 py-2 border rounded-md ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Clear, descriptive title"
            />
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL Slug* <span className="text-xs text-gray-500">(auto-generate from title)</span>
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm">
                devblog.com/
              </span>
              <input
                {...register("slug", { required: "Slug is required" })}
                className={`flex-1 px-4 py-2 border rounded-r-md ${errors.slug ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="react-hooks-best-practices"
              />
            </div>
            {errors.slug && <p className="mt-1 text-sm text-red-600">{errors.slug.message}</p>}
          </div>
        </div>

        {/* Featured Image URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
            <FiImage className="mr-1" /> Featured Image URL
          </label>
          <div className="flex items-center">
            <FiLink className="ml-3 text-gray-400 absolute" />
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md"
              placeholder="https://example.com/featured-image.jpg"
            />
          </div>
          {imageUrl && (
            <div className="mt-3">
              <img 
                src={imageUrl} 
                alt="Featured preview" 
                className="max-w-full h-auto rounded-md border max-h-60"
                onError={(e) => {
                  e.target.style.display = 'none'; // Hide if image fails to load
                }}
              />
            </div>
          )}
        </div>

        {/* Tech Stack */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
            <FiCpu className="mr-1" /> Technology Stack*
          </label>
          <div className="flex flex-wrap gap-2 mb-2">
            {techStack.map((tech, index) => (
              <span key={index} className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm">
                {tech}
                <button 
                  type="button" 
                  onClick={() => setTechStack(techStack.filter((_, i) => i !== index))}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="flex">
            <input
              type="text"
              value={newTech}
              onChange={(e) => setNewTech(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md"
              placeholder="Add technology (e.g. React, Node.js)"
              onKeyDown={(e) => e.key === 'Enter' && addTechStack()}
            />
            <button 
              type="button" 
              onClick={addTechStack}
              className="px-4 bg-blue-600 text-white rounded-r-md hover:bg-blue-700"
            >
              Add
            </button>
          </div>
        </div>

        {/* Difficulty Level */}
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Difficulty Level*
            </label>
            <select
              {...register("difficulty", { required: "Please select difficulty level" })}
              className={`w-full px-4 py-2 border rounded-md ${errors.difficulty ? 'border-red-500' : 'border-gray-300'}`}
            >
              <option value="">Select level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            {errors.difficulty && <p className="mt-1 text-sm text-red-600">{errors.difficulty.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FiGitBranch className="mr-1" /> Version Compatibility
            </label>
            <input
              {...register("version")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              placeholder="e.g. React 18+, Node 16+"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FiAlertTriangle className="mr-1" /> Common Pitfalls
            </label>
            <input
              {...register("pitfalls")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              placeholder="Common mistakes to avoid"
            />
          </div>
        </div>

        {/* Code Snippets */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700 flex items-center">
              <FiCode className="mr-1" /> Code Examples
            </label>
            <button 
              type="button" 
              onClick={addCodeSnippet}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              + Add Another Snippet
            </button>
          </div>
          
          {codeSnippets.map((snippet, index) => (
            <div key={index} className="mb-4">
              <div className="flex gap-3 mb-2">
                <select
                  value={snippet.language}
                  onChange={(e) => {
                    const updated = [...codeSnippets];
                    updated[index].language = e.target.value;
                    setCodeSnippets(updated);
                  }}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="csharp">C#</option>
                  <option value="php">PHP</option>
                  <option value="bash">Bash/Shell</option>
                </select>
                <button
                  type="button"
                  onClick={() => setCodeSnippets(codeSnippets.filter((_, i) => i !== index))}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
              <textarea
                value={snippet.content}
                onChange={(e) => {
                  const updated = [...codeSnippets];
                  updated[index].content = e.target.value;
                  setCodeSnippets(updated);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-md font-mono text-sm h-32"
                placeholder={`Enter your ${snippet.language} code here...`}
              />
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Detailed Explanation*
          </label>
          <textarea
            {...register("content", { required: "Content is required" })}
            rows={10}
            className={`w-full px-4 py-2 border rounded-md ${errors.content ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Provide detailed explanations, concepts, and examples..."
          />
          <p className="mt-1 text-xs text-gray-500">
            Pro Tip: Use Markdown for formatting (headers, lists, code blocks)
          </p>
          {errors.content && <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>}
        </div>

        {/* Additional Options */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FiTag className="mr-1" /> Tags
            </label>
            <input
              {...register("tags")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              placeholder="webdev, react, performance (comma separated)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Estimated Reading Time (minutes)
            </label>
            <input
              type="number"
              {...register("readingTime")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              placeholder="e.g. 8"
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700"
          >
            Publish Technical Blog
          </button>
        </div>
      </form>
    </div>
  );
};

export default Blogs;