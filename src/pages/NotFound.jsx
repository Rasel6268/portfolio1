import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white px-4 text-center">
      <h1 className="text-6xl font-bold text-pink-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-gray-400 mb-6 max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-white font-medium hover:shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      >
        Return to Home
      </Link>
    </div>
  );
};

export default NotFound;

