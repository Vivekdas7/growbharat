import React from "react";
import { company_logos } from "../assets/assets";

const TrustedBy = () => {
  const baseLogos = [
    ...company_logos,
    ...company_logos,
    ...company_logos,
    ...company_logos,
  ];
  const marqueeLogos = [...baseLogos, ...baseLogos];

  return (
    <section className="border-b border-gray-100 dark:border-gray-900 bg-slate-50/60 dark:bg-gray-900/40 py-10 px-4 sm:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 text-center">
          Trusted Technology Ecosystem &amp; Standards
        </p>

        <div className="relative w-full overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-16 before:bg-gradient-to-r before:from-slate-50 before:to-transparent dark:before:from-gray-950 after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-16 after:bg-gradient-to-l after:from-slate-50 after:to-transparent dark:after:from-gray-950">
          <div className="flex w-max items-center gap-12 sm:gap-16 animate-marquee-ltr">
            {marqueeLogos.map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt="Technology Partner Logo"
                className="h-7 sm:h-8 w-auto object-contain opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-200 shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
