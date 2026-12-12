import React from "react";
import assets from "../assets/assets";
import Title from "./Title";

const servicesData = [
  {
    category: "Mobile",
    title: "App Development",
    description:
      "High-performance iOS and Android applications engineered for native speed, reliability, and enterprise scale.",
    icon: assets.ads_icon,
  },
  {
    category: "Cloud & Web",
    title: "SaaS Solutions",
    description:
      "Multi-tenant cloud platforms and internal tools built with secure data layers, clean APIs, and modern UX.",
    icon: assets.marketing_icon,
  },
  {
    category: "Growth",
    title: "Social Marketing",
    description:
      "Data-backed acquisition campaigns and brand positioning strategies that convert prospects into long-term clients.",
    icon: assets.social_icon,
  },
  {
    category: "Brand",
    title: "Content Creation",
    description:
      "Executive brand messaging, product storytelling, and digital media systems built for B2B and consumer trust.",
    icon: assets.content_icon,
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-16 md:py-24 px-4 sm:px-8 lg:px-16 bg-white dark:bg-gray-950 text-gray-800 dark:text-white transition-colors"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <Title
          title="Core Capabilities"
          desc="From strategy and architecture to deployment, we deliver technology solutions that move your business forward."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full mt-4">
          {servicesData.map((service) => (
            <div
              key={service.title}
              className="flex flex-col justify-between p-6 rounded-2xl bg-slate-50/70 dark:bg-gray-900/70 border border-gray-200/80 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-white dark:bg-gray-800 border border-gray-200/70 dark:border-gray-700 shadow-xs">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {service.category}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
