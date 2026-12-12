import React from "react";
import { Link } from "react-router-dom";
import OurWork from "../components/OurWork";

const WorkPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-white pb-20">
      <OurWork />

      <div className="max-w-4xl mx-auto mt-14 px-4 sm:px-8">
        <div className="p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-gray-800 bg-slate-50/70 dark:bg-gray-900/60 text-center space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">
            Have a similar product in mind?
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Share your scope in our interactive onboarding portal and get a tailored roadmap from the Malvian Technologies team.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Link
              to="/onboarding"
              className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-sm hover:shadow-md transition-all"
            >
              Begin Onboarding
            </Link>
            <Link
              to="/services"
              className="px-6 py-3 rounded-full text-sm font-semibold border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkPage;

