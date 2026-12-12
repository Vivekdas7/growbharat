import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import assets from "../assets/assets";
import BrandLogo from "./BrandLogo";
import ThemeToggleBtn from "./ThemeToggleBtn";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },

  { label: "Team", to: "/team" },
  { label: "Careers", to: "/careers" },
  { label: "Onboarding", to: "/onboarding" },
];

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Prevent background content scrolling when menu is active
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [sidebarOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-xl font-medium bg-white/80 dark:bg-gray-950/80 border-b border-gray-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-8 lg:px-16 py-4">
          {/* Logo */}
          <Link to="/" aria-label="Malvian Technologies Home" className="relative z-50">
            <BrandLogo />
          </Link>

          {/* Desktop-Only Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 text-gray-700 dark:text-gray-200 text-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${isActive
                    ? "text-indigo-600 dark:text-indigo-400 font-bold"
                    : ""
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Action Controls Side */}
          <div className="flex items-center gap-3 sm:gap-4 relative z-50">
            <ThemeToggleBtn theme={theme} setTheme={setTheme} />

            {/* Contact Button (Desktop) */}
            <Link
              to="/contact"
              className="text-sm hidden lg:flex items-center gap-2 bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-6 py-2 rounded-full font-medium hover:scale-105 transition-all duration-300 shadow-sm"
            >
              Contact <img src={assets.arrow_icon} className="w-3.5 invert dark:invert-0" alt="arrow" />
            </Link>

            {/* Premium Hamburger Toggle Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex flex-col justify-center items-center w-8 h-8 gap-1.5 lg:hidden focus:outline-none"
              aria-label="Toggle Menu"
            >
              <span className={`h-0.5 w-6 bg-gray-800 dark:bg-white rounded transition-all duration-300 ease-out transform ${sidebarOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`h-0.5 w-6 bg-gray-800 dark:bg-white rounded transition-all duration-300 ease-out ${sidebarOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`h-0.5 w-6 bg-gray-800 dark:bg-white rounded transition-all duration-300 ease-out transform ${sidebarOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay Navigation */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-white/95 dark:bg-gray-950/95 backdrop-blur-2xl z-30 lg:hidden flex flex-col justify-center items-center">
          <div className="flex flex-col items-center gap-6 text-center">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `text-2xl font-bold tracking-wide transition-colors ${isActive
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              onClick={() => setSidebarOpen(false)}
              to="/contact"
              className={({ isActive }) =>
                `text-2xl font-bold tracking-wide transition-colors ${isActive
                  ? "text-indigo-600 dark:text-indigo-400"
                  : "text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
                }`
              }
            >
              Contact Us
            </NavLink>

            <Link
              onClick={() => setSidebarOpen(false)}
              to="/contact"
              className="mt-2 flex items-center gap-2 bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-8 py-3 rounded-full font-semibold text-base shadow-lg"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;