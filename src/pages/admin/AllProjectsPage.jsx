import React, { useEffect, useState } from 'react';
import ProjectCard from '../../components/adminComp/Card';
import api from '../../api/api';
import { Link } from 'react-router';

const AllProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
  let isMounted = true;
  setLoader(true);
  api.get('/all-project')
    .then(res => {
      if (isMounted && Array.isArray(res.data)) {
        setProjects(res.data);
      }
    })
    .catch(() => {
      // Silently handle offline/empty state
    })
    .finally(() => {
      if (isMounted) setLoader(false);
    });

  return () => {
    isMounted = false;
  };
}, []);

if (loader) {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
    </div>
  );
}

return (
  <div className="container mx-auto px-4 py-8">
    <div className="flex items-center justify-between mb-8 p-4 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg shadow-md">
      <div>
        <h1 className="text-3xl font-bold text-white">All Projects</h1>
        <p className="text-blue-100 mt-1">Manage your projects efficiently</p>
      </div>
      <div>
        <Link to="/admin/add-project" className="flex items-center gap-2 cursor-pointer bg-white hover:bg-gray-50 text-blue-600 font-medium py-3 px-6 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Project
        </Link>
      </div>
    </div>

    {projects.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-100">
          <p className="text-gray-500">No projects found. Add your first project!</p>
        </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {
              projects.map((project) => (
                <ProjectCard key={project._id || project.id || project.projectHeader} project={project} />
              ))
            }
        </div>
      )}
      </div>
    );
};

    export default AllProjectsPage;
