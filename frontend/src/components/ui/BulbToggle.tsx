"use client";

import { useState } from "react";

interface BulbToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export function BulbToggle({ isDark, onToggle }: BulbToggleProps) {
  const [swingKey, setSwingKey] = useState(0);

  const handleClick = () => {
    setSwingKey((k) => k + 1);
    onToggle();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="paper-bulb-btn"
      data-dark={isDark}
      aria-label={isDark ? "Turn lights on (switch to light mode)" : "Turn lights off (switch to dark mode)"}
      title={isDark ? "Lights on" : "Lights off"}
    >
      <span key={swingKey} className="paper-bulb-swing" aria-hidden="true">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="paper-bulb-svg"
        >
          {/* Glow rays (visible in light mode / bulb ON) */}
          <g className="paper-bulb-rays" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <line x1="12" y1="1.8" x2="12" y2="3.6" />
            <line x1="4.7" y1="4.9" x2="6" y2="6.2" />
            <line x1="19.3" y1="4.9" x2="18" y2="6.2" />
            <line x1="2.4" y1="11.2" x2="4.2" y2="11.2" />
            <line x1="21.6" y1="11.2" x2="19.8" y2="11.2" />
          </g>

          {/* Bulb glass globe */}
          <path
            className="paper-bulb-glass"
            d="M9 17.5V16.2C9 15.1 8.4 14.2 7.6 13.4C6.6 12.4 6 11 6 9.5C6 6.5 8.7 4 12 4C15.3 4 18 6.5 18 9.5C18 11 17.4 12.4 16.4 13.4C15.6 14.2 15 15.1 15 16.2V17.5H9Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />

          {/* Filament loop */}
          <path
            className="paper-bulb-filament"
            d="M10.4 16.5V12.8L9.6 11.4M13.6 16.5V12.8L14.4 11.4M9.6 11.4C10.4 10.6 11.2 12 12 11.2C12.8 10.4 13.6 12 14.4 11.4"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Screw base */}
          <path
            d="M9.6 19.6H14.4M10.5 21.8H13.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </button>
  );
}
