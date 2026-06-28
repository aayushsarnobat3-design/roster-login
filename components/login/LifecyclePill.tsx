"use client";

import React, { useState, useEffect } from "react";
import { LIFECYCLE_STEPS } from "../../lib/data";

export function LifecyclePill() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LIFECYCLE_STEPS.length);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="lifecycle" className="opacity-0">
      <p className="mb-3.5 text-[11px] font-medium uppercase tracking-[0.07em] text-[#6B7280]">
        Campaign lifecycle
      </p>

      <div
        className="flex w-fit items-center gap-0 rounded-full border border-black/[0.08] px-2 py-1.5"
        style={{
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        {LIFECYCLE_STEPS.map((step, i) => (
          <React.Fragment key={step.id}>
            <span
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-300 ${
                activeIndex === i
                  ? "lifecycle-step-active"
                  : "text-[#6B7280]"
              }`}
            >
              {step.label}
            </span>

            {i < LIFECYCLE_STEPS.length - 1 && (
              <span className="px-0.5 text-[11px] text-black/20">›</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}