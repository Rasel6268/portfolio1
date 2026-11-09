import React from "react";

export const LoadingFallback = () => (
  <div className="flex justify-center items-center min-h-[50vh] w-full" role="status" aria-label="Loading">
    <div className="relative">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500"></div>
      <div className="sr-only">Loading content...</div>
    </div>
  </div>
);

export default LoadingFallback;

