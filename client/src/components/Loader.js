import React from 'react';

/**
 * Loader Component
 * Displays a loading spinner with message
 */
const Loader = ({ message = 'Analyzing your code with AI...' }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-8 animate-fade-in">
      <div className="bg-gradient-to-r from-dark-800 to-dark-700 border border-blue-600/30 rounded-lg p-8 flex flex-col items-center justify-center gap-4">
        {/* Spinner */}
        <div className="relative w-12 h-12">
          <svg
            className="animate-spin text-blue-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          
          {/* Outer ring animation */}
          <div className="absolute inset-0 border-2 border-purple-500/30 rounded-full animate-pulse" />
        </div>

        {/* Loading Text */}
        <p className="text-dark-200 text-lg font-medium">{message}</p>

        {/* Progress indicator dots */}
        <div className="flex gap-2 mt-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loader;
