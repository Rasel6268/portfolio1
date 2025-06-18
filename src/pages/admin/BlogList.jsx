import React, { useEffect, useState } from 'react';
import BlogCard from '../../components/adminComp/BlogCard';
import axios, { all } from 'axios';

const BlogList = () => {
    const [all_blog, setAll_blog] = useState([])
    const [loader, setLoader] = useState(true)
    useEffect(() => {
        axios.get('http://localhost:3000/all-blogs')
            .then(res => setAll_blog(res.data))
            .catch(err => err.message)
            .finally(() => {
                setLoader(false)
            })
    }, [])
    if (loader) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
            </div>
        );
    }
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {
                all_blog.map(blogItem => <BlogCard blog={blogItem} />)
            }

            {/* You would typically map through an array of blogs */}
            {/* {blogs.map(blog => <BlogCard key={blog.id} blog={blog} />)} */}
        </div>
    );
};

export default BlogList;