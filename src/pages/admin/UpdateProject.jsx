import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/api';
import { toast } from 'react-toastify';
import { useLoaderData } from 'react-router';

const UpdateProject = () => {
    const loaderData = useLoaderData();
    const projectData = loaderData?.data;
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [status, setStatus] = useState(projectData?.status || '');
    const [completionPercentage, setCompletionPercentage] = useState(projectData?.completionPercentage || '');
    const [technologies, setTechnologies] = useState(projectData?.technologies?.join(', ') || '');

    const statusOptions = ['Active', 'In Progress', 'Completed'];
    const projectTypeOptions = ['Frontend', 'Backend', 'Full Stack'];
    const percentageOptions = {
        'Active': ["Planning (5%)"],
        'In Progress': ['10%', '20%', '25%', '30%', '50%', '60%', '65%', '75%', "80%"],
        'Completed': ['100%']
    };

    // Set default values when component mounts or projectData changes
    useEffect(() => {
        if (projectData) {
            reset({
                projectHeader: projectData.projectHeader,
                projectType: projectData.projectType,
                projectDetails: projectData.projectDetails,
                imageUrl: projectData.imageUrl,
                liveDemoUrl: projectData.liveDemoUrl,
                githubRepo: projectData.githubRepo
            });
            setStatus(projectData.status);
            setCompletionPercentage(projectData.completionPercentage);
            setTechnologies(projectData.technologies?.join(', ') || '');
        }
    }, [projectData, reset]);

    const onSubmit = async (data) => {
        const formData = {
            ...data,
            status,
            completionPercentage: status === 'Completed' ? '100%' : completionPercentage,
            technologies: technologies.split(',').map(tech => tech.trim()).filter(tech => tech),
        };

        try {
            await api.put(`/project_update/${projectData?._id}`, formData);

            toast.success("Project updated successfully!", {
                position: "top-right",
                autoClose: 3000,
            });
        } catch {
            toast.error("Something went wrong. Try again.", {
                position: "top-right",
                autoClose: 3000,
            });
        }
    };

    if (!projectData) {
        return (
            <div className="max-w-4xl mx-auto p-8 my-10 bg-white rounded-lg shadow-md text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Project Not Found</h2>
                <p className="text-gray-600 mb-4">Unable to load project data or server is currently offline.</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-8 my-10 bg-white rounded-lg shadow-md">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Update Project</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Project Header */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="projectHeader" className="block text-sm font-medium text-gray-700 mb-2">
                            Project Header*
                        </label>
                        <input
                            id="projectHeader"
                            type="text"
                            {...register("projectHeader", { required: "Project header is required" })}
                            className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 ${errors.projectHeader ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
                                }`}
                            placeholder="Enter project title"
                        />
                        {errors.projectHeader && (
                            <p className="mt-2 text-sm text-red-600">{errors.projectHeader.message}</p>
                        )}
                    </div>

                    {/* Project Type */}
                    <div>
                        <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">
                            Project Type*
                        </label>
                        <select
                            id="projectType"
                            {...register("projectType", { required: "Project type is required" })}
                            className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 ${errors.projectType ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
                                }`}
                        >
                            <option value="" disabled>Select project type</option>
                            {projectTypeOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                        {errors.projectType && (
                            <p className="mt-2 text-sm text-red-600">{errors.projectType.message}</p>
                        )}
                    </div>
                </div>

                {/* Project Details */}
                <div>
                    <label htmlFor="projectDetails" className="block text-sm font-medium text-gray-700 mb-2">
                        Project Details*
                    </label>
                    <textarea
                        id="projectDetails"
                        rows={5}
                        {...register("projectDetails", { required: "Project details are required" })}
                        className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 ${errors.projectDetails ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
                            }`}
                        placeholder="Describe your project..."
                    />
                    {errors.projectDetails && (
                        <p className="mt-2 text-sm text-red-600">{errors.projectDetails.message}</p>
                    )}
                </div>

                {/* Technologies/Languages and Image URL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="technologies" className="block text-sm font-medium text-gray-700 mb-2">
                            Technologies/Languages
                        </label>
                        <input
                            id="technologies"
                            type="text"
                            value={technologies}
                            onChange={(e) => setTechnologies(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
                            placeholder="React, Node.js, MongoDB (comma separated)"
                        />
                        <p className="mt-2 text-xs text-gray-500">Enter technologies separated by commas</p>
                    </div>

                    <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-2">
                            Image URL
                        </label>
                        <input
                            id="imageUrl"
                            type="url"
                            {...register("imageUrl")}
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>
                </div>

                {/* Project Status */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Status*
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                        {statusOptions.map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => setStatus(option)}
                                className={`py-3 px-4 rounded-md border text-sm cursor-pointer ${status === option
                                    ? 'bg-blue-100 border-blue-500 text-blue-700'
                                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                    {!status && (
                        <p className="mt-2 text-sm text-red-600">Please select a project status</p>
                    )}
                </div>

                {/* Completion Percentage (conditional) */}
                {status && percentageOptions[status].length > 0 && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Completion Percentage*
                        </label>
                        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                            {percentageOptions[status].map((percent) => (
                                <button
                                    key={percent}
                                    type="button"
                                    onClick={() => setCompletionPercentage(percent)}
                                    className={`py-3 px-4 rounded-md border text-sm cursor-pointer ${completionPercentage === percent
                                        ? 'bg-blue-100 border-blue-500 text-blue-700'
                                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    {percent}
                                </button>
                            ))}
                        </div>
                        {!completionPercentage && (
                            <p className="mt-2 text-sm text-red-600">Please select a completion percentage</p>
                        )}
                    </div>
                )}

                {/* Live Demo URL and GitHub Repo */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="liveDemoUrl" className="block text-sm font-medium text-gray-700 mb-2">
                            Live Demo URL
                        </label>
                        <input
                            id="liveDemoUrl"
                            type="url"
                            {...register("liveDemoUrl")}
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
                            placeholder="https://example.com/demo"
                        />
                    </div>

                    <div>
                        <label htmlFor="githubRepo" className="block text-sm font-medium text-gray-700 mb-2">
                            GitHub Repository URL
                        </label>
                        <input
                            id="githubRepo"
                            type="url"
                            {...register("githubRepo")}
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
                            placeholder="https://github.com/username/repo"
                        />
                    </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-lg font-medium cursor-pointer"
                    >
                        Update Project
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateProject;
