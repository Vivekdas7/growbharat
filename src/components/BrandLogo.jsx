import React, { useId } from "react";

/**
 * Reusable vector brand logo for Malvian Technologies.
 * Automatically adapts typography and accents to light and dark themes.
 */
const BrandLogo = ({ className = "", compact = false }) => {
  const uid = useId().replace(/:/g, "");
  const leftGradId = `malvian-left-${uid}`;
  const rightGradId = `malvian-right-${uid}`;
  const sparkGradId = `malvian-spark-${uid}`;

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 drop-shadow-[0_4px_12px_rgba(80,68,229,0.28)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={leftGradId} x1="6" y1="10" x2="26" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4338CA" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id={rightGradId} x1="22" y1="10" x2="42" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#4D8CEA" />
            <stop offset="100%" stopColor="#5044E5" />
          </linearGradient>
          <linearGradient id={sparkGradId} x1="24" y1="7" x2="24" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#7C72F1" />
          </linearGradient>
        </defs>

        {/* Left Folded Ribbon of "M" */}
        <path
          d="M6 36.5V13.2C6 11.43 7.43 10 9.2 10H12.3C13.26 10 14.17 10.43 14.78 11.17L24 22.4V32.4L13.5 19.6V36.5C13.5 37.88 12.38 39 11 39H8.5C7.12 39 6 37.88 6 36.5Z"
          fill={`url(#${leftGradId})`}
        />

        {/* Right Folded Ribbon of "M" */}
        <path
          d="M42 36.5V13.2C42 11.43 40.57 10 38.8 10H35.7C34.74 10 33.83 10.43 33.22 11.17L24 22.4V32.4L34.5 19.6V36.5C34.5 37.88 35.62 39 37 39H39.5C40.88 39 42 37.88 42 36.5Z"
          fill={`url(#${rightGradId})`}
        />

        {/* Subtle Center Prism Facet Highlight */}
        <path
          d="M24 22.4L27.8 27.05L24 32.4L20.2 27.05L24 22.4Z"
          fill="#FFFFFF"
          fillOpacity="0.22"
        />

        {/* Apex Tech Node / Diamond Spark */}
        <path
          d="M24 7L27.4 12.2L24 17.4L20.6 12.2L24 7Z"
          fill={`url(#${sparkGradId})`}
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-lg sm:text-[21px] font-extrabold tracking-tight text-gray-900 dark:text-white">
            Malvian
          </span>
          <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.22em] uppercase bg-gradient-to-r from-[#5044E5] to-[#4d8cea] dark:from-[#818cf8] dark:to-[#38bdf8] bg-clip-text text-transparent mt-0.5">
            Technologies
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;

