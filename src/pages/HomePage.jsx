import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import TrustedBy from "../components/TrustedBy";
import Services from "../components/Services";
import OurWork from "../components/OurWork";

const ENTERPRISE_PILLARS = [
  {
    code: "01",
    title: "Architecture & Security First",
    description:
      "Every web, mobile, and SaaS system is built on clean modular foundations, role-based security, and resilient cloud infrastructure.",
  },
  {
    code: "02",
    title: "Predictable Agile Execution",
    description:
      "Structured weekly milestones, transparent sprint tracking, and dedicated engineering pods ensure on-time production releases.",
  },
  {
    code: "03",
    title: "End-to-End Lifecycle Support",
    description:
      "From guided client onboarding and UX prototyping to deployment, growth analytics, and post-launch maintenance.",
  },
];

const HomePage = () => {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />

      {/* Enterprise Delivery Standards */}
      <section className="py-16 md:py-20 px-4 sm:px-8 lg:px-16 bg-white dark:bg-gray-950 text-gray-800 dark:text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Why Malvian Technologies
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-1">
                Built for Enterprise Reliability
              </h2>
            </div>
            <Link
              to="/team"
              className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Meet Our Leadership &amp; Team →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENTERPRISE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="p-6 rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-slate-50/50 dark:bg-gray-900/50"
              >
                <span className="text-xs font-black tracking-widest text-indigo-600 dark:text-indigo-400">
                  {pillar.code}
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Corporate Engagement & Careers CTA */}
      <section className="py-16 md:py-20 px-4 sm:px-8 lg:px-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto rounded-3xl border border-gray-200 dark:border-gray-800 bg-slate-900 dark:bg-gray-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              Partner With Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
              Ready to launch your next platform or join our team?
            </h2>
            <p className="text-sm sm:text-base text-gray-300 mt-2.5 leading-relaxed">
              Initiate your project through our guided client onboarding portal, speak directly with our solutions team, or explore open roles at Malvian Technologies.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/onboarding"
              className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-sm hover:opacity-95 transition-opacity"
            >
              Project Onboarding
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-white text-gray-900 hover:bg-gray-100 transition-colors"
            >
              Contact Sales
            </Link>
            <Link
              to="/careers"
              className="px-6 py-3.5 rounded-xl text-sm font-semibold border border-gray-700 text-gray-200 hover:border-gray-500 transition-colors"
            >
              Careers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
