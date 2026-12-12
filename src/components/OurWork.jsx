import React from "react";
import { Link } from "react-router-dom";
import Title from "./Title";
import assets from "../assets/assets";

const workData = [
  {
    sector: "FinTech",
    title: "Paisa Track",
    description:
      "An intuitive expense tracking and portfolio analytics platform designed to simplify personal and SMB budget management.",
    image: assets.work_dashboard_management,
  },
  {
    sector: "Travel Tech",
    title: "EasyMyBook",
    description:
      "A real-time travel technology platform facilitating seamless flight, train, and cab reservations at scale.",
    image: assets.work_mobile_app,
  },
  {
    sector: "Digital Agency",
    title: "Sandbyte Studio",
    description:
      "An enterprise digital presence platform delivering web engineering, technical SEO optimization, and brand systems.",
    image: assets.work_fitness_app,
  },
];

const OurWork = () => {
  return (
    <section
      id="our-work"
      className="py-16 md:py-24 px-4 sm:px-8 lg:px-16 bg-slate-50/50 dark:bg-gray-900/30 border-y border-gray-100 dark:border-gray-900 text-gray-800 dark:text-white transition-colors"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <Title
          title="Selected Case Studies"
          desc="A look at digital platforms and consumer applications engineered by Malvian Technologies."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-4">
          {workData.map((work) => (
            <div
              key={work.title}
              className="group flex flex-col bg-white dark:bg-gray-950 rounded-2xl border border-gray-200/80 dark:border-gray-800 overflow-hidden shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-gray-900">
                <img
                  src={work.image}
                  className="w-full h-full object-cover group-hover:scale-103 duration-500 transition-transform"
                  alt={work.title}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {work.sector}
                </span>
                <h3 className="mt-1.5 mb-2 text-lg font-bold text-gray-900 dark:text-white">
                  {work.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {work.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/onboarding"
            className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#5044E5] to-[#4d8cea] rounded-xl shadow-sm hover:opacity-95 transition-opacity"
          >
            Start a Project
          </Link>
          <Link
            to="/work"
            className="px-6 py-3 text-sm font-semibold border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-200 rounded-xl hover:border-indigo-400 transition-colors"
          >
            Explore Portfolio →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OurWork;
