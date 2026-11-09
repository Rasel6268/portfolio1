import React, { useEffect, useState } from 'react';
import BlogCard from '../../components/adminComp/BlogCard';
import api from '../../api/api';

const BlogList = () => {
    const [all_blog, setAll_blog] = useState([]);
    const [loader, setLoader] = useState(true);

    useEffect(() => {
        let isMounted = true;
        api.get('/all-blogs')
            .then(res => {
                if (isMounted && Array.isArray(res.data)) {
                    setAll_blog(res.data);
                }
            })
            .catch(() => {
                // Silently fallback if server is offline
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
        <div className="container mx-auto p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Manage Blogs</h1>
            {all_blog.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
                    <p className="text-gray-500">No blog posts found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {all_blog.map((blogItem) => (
                        <BlogCard key={blogItem._id || blogItem.id || blogItem.slug || blogItem.title} blog={blogItem} />
                    ))}
                </div>
            )}
        </div>
        );
};

        export default BlogList;
