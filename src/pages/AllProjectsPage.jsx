import React from 'react';
import ProjectCard from '../components/adminComp/Card';



const AllProjectsPage = () => {
    const projects = [
  {
    id: 1,
    projectHeader: "E-Commerce Website",
    projectDetails: "A full-featured online store with product listings, cart functionality, and payment processing.",
    imageUrl: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    status: "In Progress",
    completionPercentage: "50%",
    liveDemoUrl: "https://ecommerce-demo.example.com",
    githubRepo: "https://github.com/username/ecommerce-website",
    createdAt: "2023-05-15"
  },
  {
    id: 2,
    projectHeader: "Portfolio Dashboard",
    projectDetails: "A personal dashboard to showcase my projects, skills, and professional experience.",
    imageUrl: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    status: "Completed",
    completionPercentage: "100%",
    liveDemoUrl: "https://myportfolio.example.com",
    githubRepo: "https://github.com/username/portfolio-dashboard",
    createdAt: "2023-03-10"
  },
  {
    id: 3,
    projectHeader: "Task Management App",
    projectDetails: "A productivity application for organizing tasks with drag-and-drop functionality and team collaboration.",
    imageUrl: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    status: "Active",
    liveDemoUrl: "https://tasks.example.com",
    githubRepo: "https://github.com/username/task-manager",
    createdAt: "2023-06-20"
  },
  {
    id: 4,
    projectHeader: "Weather Forecast App",
    projectDetails: "Real-time weather application with 5-day forecasts and location-based services.",
    imageUrl: "https://images.unsplash.com/photo-1492011221367-f47e3ccd77a0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    status: "In Progress",
    completionPercentage: "25%",
    githubRepo: "https://github.com/username/weather-app",
    createdAt: "2023-07-05"
  },
  {
    id: 5,
    projectHeader: "Recipe Finder",
    projectDetails: "Application to search recipes by ingredients with nutritional information and cooking instructions.",
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    status: "In Progress",
    completionPercentage: "75%",
    liveDemoUrl: "https://recipes.example.com",
    createdAt: "2023-04-18"
  }
];
    return (
       <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">All Projects</h1>
      
      {projects.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No projects found. Add your first project!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
           
          ))}
        </div>
      )}
    </div>
    );
};

export default AllProjectsPage;