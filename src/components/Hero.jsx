import React from "react";
import { Link } from "react-router-dom";
import assets from "../assets/assets";

const KEY_METRICS = [
  { value: "50+", label: "Enterprise & SaaS Launches" },
  { value: "99.9%", label: "Cloud Uptime Standard" },
  { value: "24/7", label: "Dedicated Engineering Support" },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative bg-white dark:bg-gray-950 text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-900 transition-colors"
    >
      {/* Subtle architectural grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Corporate Value Proposition */}
        <div className="lg:col-span-6 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/60">
            <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
            Malvian Technologies
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-gray-900 dark:text-white">
            Enterprise Software &{" "}
            <span className="bg-gradient-to-r from-[#5044E5] to-[#4d8cea] bg-clip-text text-transparent">
              Digital Solutions
            </span>{" "}
            Built to Scale.
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
            We partner with forward-thinking organizations to architect secure SaaS platforms, native mobile applications, and high-converting digital ecosystems from discovery to production.
          </p>

          {/* Primary & Secondary Corporate CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              to="/onboarding"
              className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#5044E5] to-[#4d8cea] text-white shadow-sm hover:shadow-md hover:opacity-95 transition-all"
            >
              Start Client Onboarding
            </Link>
            <Link
              to="/services"
              className="px-6 py-3.5 rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors"
            >
              Explore Capabilities
            </Link>
            <Link
              to="/careers"
              className="px-4 py-3.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Careers →
            </Link>
          </div>

          {/* Corporate Key Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 dark:border-gray-800/80">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white">
                  {metric.value}
                </p>
                <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Clean Platform Showcase */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-slate-50 dark:bg-gray-900 p-2 sm:p-3 shadow-lg">
            <div className="overflow-hidden rounded-xl border border-gray-200/60 dark:border-gray-800 bg-white dark:bg-gray-950">
              <img
                src={assets.hero_img}
                alt="Malvian Technologies Enterprise Platform Showcase"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
