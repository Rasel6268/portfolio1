import { FiBriefcase, FiUsers, FiSettings, FiBarChart2, FiFileText, FiMail } from 'react-icons/fi';
import { Link } from 'react-router';

const PortfolioDashboard = () => {
    // Sample data
    const stats = [
        { title: "Total Projects", value: 24, change: "+12%", icon: <FiBriefcase className="text-blue-500" /> },
        { title: "Visitors", value: "1.2K", change: "+8.5%", icon: <FiUsers className="text-purple-500" /> },
        { title: "Messages", value: 56, change: "+3.2%", icon: <FiMail className="text-green-500" /> },
        { title: "Performance", value: "89%", change: "+4.1%", icon: <FiBarChart2 className="text-orange-500" /> }
    ];

    const recentProjects = [
        { name: "E-commerce Platform", progress: 85, status: "Active", lastUpdated: "2 hours ago" },
        { name: "Portfolio Redesign", progress: 100, status: "Completed", lastUpdated: "1 day ago" },
        { name: "Mobile App", progress: 45, status: "In Progress", lastUpdated: "3 days ago" },
        { name: "API Integration", progress: 70, status: "Active", lastUpdated: "5 days ago" }
    ];

    const recentMessages = [
        { name: "Sarah Johnson", message: "Interested in collaboration...", time: "10 min ago", read: false },
        { name: "Michael Chen", message: "Feedback on your latest project", time: "2 hours ago", read: true },
        { name: "Emma Wilson", message: "Job opportunity inquiry", time: "1 day ago", read: true }
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <div className="flex justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                                    <p className="mt-1 text-2xl font-semibold text-gray-900">{stat.value}</p>
                                    <p className="mt-1 text-sm text-green-600">{stat.change}</p>
                                </div>
                                <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gray-50">
                                    {stat.icon}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Projects Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white shadow-sm rounded-lg border border-gray-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                                <h2 className="font-semibold text-lg text-gray-900">Recent Projects</h2>
                                <button className="text-sm text-blue-600 hover:text-blue-500">View All</button>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {recentProjects.map((project, index) => (
                                    <div key={index} className="px-6 py-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-medium text-gray-900">{project.name}</h3>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {project.status} • {project.lastUpdated}
                                                </p>
                                            </div>
                                            <span className={`px-2 py-1 text-xs rounded-full ${project.status === "Completed" ? "bg-green-100 text-green-800" :
                                                    project.status === "Active" ? "bg-blue-100 text-blue-800" :
                                                        "bg-yellow-100 text-yellow-800"
                                                }`}>
                                                {project.status}
                                            </span>
                                        </div>
                                        <div className="mt-3">
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className={`h-2 rounded-full ${project.progress === 100 ? "bg-green-500" : "bg-blue-500"
                                                        }`}
                                                    style={{ width: `${project.progress}%` }}
                                                ></div>
                                            </div>
                                            <p className="text-right text-xs text-gray-500 mt-1">{project.progress}% complete</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <button className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors flex items-center">
                                <div className="bg-blue-100 p-3 rounded-full mr-4">
                                    <FiFileText className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <Link to='/admin/add-project' className="font-medium text-gray-900">Add New Project</Link>
                                    <p className="text-sm text-gray-500">Showcase your latest work</p>
                                </div>
                            </button>
                            <button className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors flex items-center">
                                <div className="bg-purple-100 p-3 rounded-full mr-4">
                                    <FiSettings className="h-5 w-5 text-purple-600" />
                                </div>
                                <div>
                                    <h3 className="font-medium text-gray-900">Add Blog</h3>
                                    <p className="text-sm text-gray-500">Update your theme and layout</p>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Messages & Activity */}
                    <div>
                        {/* Messages */}
                        <div className="bg-white shadow-sm rounded-lg border border-gray-100 overflow-hidden mb-6">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-lg text-gray-900">Recent Messages</h2>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {recentMessages.map((message, index) => (
                                    <div key={index} className={`px-6 py-4 ${!message.read ? "bg-blue-50" : ""}`}>
                                        <div className="flex items-start">
                                            <div className={`h-2 w-2 rounded-full mt-2 mr-3 ${!message.read ? "bg-blue-500" : "bg-transparent"}`}></div>
                                            <div className="flex-1">
                                                <h3 className="font-medium text-gray-900">{message.name}</h3>
                                                <p className="text-sm text-gray-500 mt-1 truncate">{message.message}</p>
                                                <p className="text-xs text-gray-400 mt-1">{message.time}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="px-6 py-3 border-t border-gray-100 text-center">
                                <button className="text-sm text-blue-600 hover:text-blue-500">View All Messages</button>
                            </div>
                        </div>

                        {/* Activity Log */}
                        <div className="bg-white shadow-sm rounded-lg border border-gray-100 overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-lg text-gray-900">Recent Activity</h2>
                            </div>
                            <div className="px-6 py-4">
                                <div className="space-y-4">
                                    <div className="flex">
                                        <div className="flex-shrink-0 mr-3">
                                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                                <FiBriefcase className="h-4 w-4 text-blue-600" />
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-800">
                                                You added <span className="font-medium">"Task Manager App"</span> to your portfolio
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                                        </div>
                                    </div>
                                    <div className="flex">
                                        <div className="flex-shrink-0 mr-3">
                                            <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                                                <FiUsers className="h-4 w-4 text-green-600" />
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-800">
                                                <span className="font-medium">Sarah Johnson</span> viewed your profile
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
                                        </div>
                                    </div>
                                    <div className="flex">
                                        <div className="flex-shrink-0 mr-3">
                                            <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                                                <FiMail className="h-4 w-4 text-purple-600" />
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-800">
                                                You received a new message from <span className="font-medium">Michael Chen</span>
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">1 day ago</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PortfolioDashboard;