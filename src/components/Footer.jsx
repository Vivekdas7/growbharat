import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import BrandLogo from "./BrandLogo";

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      toast.error("Please enter your email address.");
      return;
    }
    toast.success("Subscribed to Malvian Technologies updates!");
    setNewsletterEmail("");
  };

  return (
    <footer className="bg-slate-50 dark:bg-gray-900 border-t border-gray-200/70 dark:border-gray-800 pt-12 pb-8 px-4 sm:px-8 lg:px-16 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-gray-200 dark:border-gray-800">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4 text-sm text-gray-600 dark:text-gray-400">
            <Link
              to="/"
              aria-label="Malvian Technologies Home"
              className="inline-block"
            >
              <BrandLogo />
            </Link>
            <p className="max-w-sm leading-relaxed">
              Enterprise software engineering, SaaS platforms, mobile applications, and digital growth systems built for modern businesses.
            </p>
          </div>

          {/* Company Navigation */}
          <div className="md:col-span-3 text-sm">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-gray-600 dark:text-gray-400">
              <li>
                <Link className="hover:text-primary transition-colors" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-primary transition-colors"
                  to="/services"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-primary transition-colors"
                  to="/work"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-primary transition-colors"
                  to="/team"
                >
                  Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals & Newsletter */}
          <div className="md:col-span-4 text-sm">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">
              Portals &amp; Updates
            </h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-gray-600 dark:text-gray-400 mb-5">
              <li>
                <Link
                  className="hover:text-primary transition-colors"
                  to="/careers"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-primary transition-colors"
                  to="/onboarding"
                >
                  Onboarding
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-primary transition-colors"
                  to="/contact"
                >
                  Contact Us
                </Link>
              </li>
            </ul>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Work email for updates"
                className="w-full px-3.5 py-2.5 text-sm outline-none rounded-xl text-gray-900 dark:text-gray-200 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-primary text-white rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            Copyright {new Date().getFullYear()} © Malvian Technologies. All Rights Reserved.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Enterprise Software • SaaS • Digital Transformation
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
