import React from "react";
import { Link } from "react-router-dom";
import ContactUs from "../components/ContactUs";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-white pb-20">
      <ContactUs />

      <div className="max-w-2xl mx-auto mt-12 px-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/onboarding"
          className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-slate-50/60 dark:bg-gray-900/60 hover:border-indigo-400 transition-all"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Ready to Start?
          </p>
          <h3 className="font-bold text-base mt-1">Client Project Onboarding →</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Submit your project scope, timeline, and assets directly.
          </p>
        </Link>

        <Link
          to="/careers"
          className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-slate-50/60 dark:bg-gray-900/60 hover:border-indigo-400 transition-all"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Hiring
          </p>
          <h3 className="font-bold text-base mt-1">Careers & Open Roles →</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Apply for open positions or pitch your role at Malvian.
          </p>
        </Link>
      </div>
    </div>
  );
};

export default ContactPage;

