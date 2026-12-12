import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-20 bg-white dark:bg-gray-950 text-gray-800 dark:text-white">
      <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        Error 404
      </span>
      <h1 className="text-4xl sm:text-6xl font-extrabold mt-2">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-md mt-3">
        The page you are looking for does not exist or may have moved. Explore our main pages below.
      </p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link
          to="/"
          className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-md"
        >
          Back to Home
        </Link>
        <Link
          to="/careers"
          className="px-6 py-3 rounded-full text-sm font-semibold border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
        >
          Careers
        </Link>
        <Link
          to="/onboarding"
          className="px-6 py-3 rounded-full text-sm font-semibold border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
        >
          Onboarding
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

