import React from "react";
import { Link } from "react-router-dom";
import Services from "../components/Services";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Onboarding",
    desc: "We align on business goals, technical architecture, and launch milestones.",
  },
  {
    step: "02",
    title: "Design & Prototyping",
    desc: "Interactive Figma wireframes and modern dark/light design systems.",
  },
  {
    step: "03",
    title: "Agile Engineering",
    desc: "Weekly sprint demos with production-ready web, mobile, or SaaS builds.",
  },
  {
    step: "04",
    title: "Launch & Growth",
    desc: "Deployment, analytics instrumentation, SEO, and continuous scaling.",
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-white pb-20">
      <Services />

      <section className="px-4 sm:px-12 lg:px-24 xl:px-40 pt-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              From Concept to Production
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-slate-50/60 dark:bg-gray-900/60"
              >
                <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">
                  STEP {item.step}
                </span>
                <h3 className="font-bold text-base mt-2 text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/onboarding"
              className="px-7 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-md hover:shadow-lg transition-all"
            >
              Start Client Onboarding
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3 rounded-full text-sm font-semibold border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-indigo-400 transition-all"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;

