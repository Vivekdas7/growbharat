import React from "react";
import { Link } from "react-router-dom";
import Teams from "../components/Teams";

const TeamPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-white pb-20">
      <Teams />

      <div className="max-w-4xl mx-auto mt-14 px-4 sm:px-8">
        <div className="p-6 sm:p-8 rounded-3xl border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-gray-900/60 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Want to join Malvian Technologies?
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Browse open engineering, design, and marketing positions or submit an open application.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/careers"
              className="px-6 py-3 rounded-full text-sm font-semibold bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-sm hover:scale-102 transition-all"
            >
              View Open Roles
            </Link>
            <Link
              to="/onboarding?track=member"
              className="px-6 py-3 rounded-full text-sm font-semibold border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950"
            >
              New Hire Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;

