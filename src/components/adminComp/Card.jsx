import React from 'react';
import { FiGithub, FiExternalLink, FiClock, FiCheckCircle, FiActivity } from 'react-icons/fi';
const ProjectCard = ({project}) => {
    const getStatusStyles = () => {
    switch (project.status) {
      case 'Active':
        return { bg: 'bg-blue-100', text: 'text-blue-800', icon: <FiActivity className="mr-1" /> };
      case 'In Progress':
        return { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: <FiClock className="mr-1" /> };
      case 'Completed':
        return { bg: 'bg-green-100', text: 'text-green-800', icon: <FiCheckCircle className="mr-1" /> };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', icon: null };
    }
  };
   const statusStyles = getStatusStyles();

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Project Image */}
      {project.imageUrl && (
        <div className="h-48 overflow-hidden">
          <img 
            src={project.imageUrl} 
            alt={project.projectHeader} 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://via.placeholder.com/400x200?text=Project+Image';
            }}
          />
        </div>
      )}
      
      {/* Project Content */}
      <div className="p-6">
        {/* Header and Status */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800 truncate">{project.projectHeader}</h3>
          <span className={`flex items-center text-xs px-2 py-1 rounded-full ${statusStyles.bg} ${statusStyles.text}`}>
            {statusStyles.icon}
            {project.status}
            {project.completionPercentage && ` (${project.completionPercentage})`}
          </span>
        </div>
        
        {/* Project Description */}
        <p className="text-gray-600 mb-4 line-clamp-3">{project.projectDetails}</p>
        
        {/* Progress Bar for In Progress projects */}
        {project.status === 'In Progress' && project.completionPercentage && (
          <div className="mb-4">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-yellow-500 h-2.5 rounded-full" 
                style={{ width: project.completionPercentage }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">Completion: {project.completionPercentage}</p>
          </div>
        )}
        
        {/* Links */}
        <div className="flex space-x-3 mt-4">
          {project.githubRepo && (
            <a 
              href={project.githubRepo} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center text-sm text-gray-600 hover:text-gray-900"
            >
              <FiGithub className="mr-1" /> Code
            </a>
          )}
          
          {project.liveDemoUrl && (
            <a 
              href={project.liveDemoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center text-sm text-gray-600 hover:text-gray-900"
            >
              <FiExternalLink className="mr-1" /> Live Demo
            </a>
          )}
        </div>
      </div>
      
      {/* Footer with additional actions */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
        <span className="text-xs text-gray-500">
          Last updated: {new Date().toLocaleDateString()}
        </span>
        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          View Details
        </button>
      </div>
    </div>
    );
};

export default ProjectCard;