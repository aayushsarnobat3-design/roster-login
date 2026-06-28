import React from "react";

export function RosterLogo() {
  return (
    <div className="mb-8 flex items-center gap-2">
      <div
        className="flex items-center justify-center rounded-[8px] bg-[#111111]"
        style={{ width: "32px", height: "32px", flexShrink: 0 }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="6" height="6" rx="1.5" fill="white" />
          <rect
            x="10"
            y="2"
            width="6"
            height="6"
            rx="1.5"
            fill="white"
            opacity="0.5"
          />
          <rect
            x="2"
            y="10"
            width="6"
            height="6"
            rx="1.5"
            fill="white"
            opacity="0.5"
          />
          <rect
            x="10"
            y="10"
            width="6"
            height="6"
            rx="1.5"
            fill="white"
            opacity="0.25"
          />
        </svg>
      </div>
      <span
        className="text-[18px] text-[#111111]"
        style={{ fontWeight: 600, letterSpacing: "-0.03em" }}
      >
        Roster
      </span>
    </div>
  );
}
