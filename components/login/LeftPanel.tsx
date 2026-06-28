"use client";

import React from "react";
import { FloatingCards } from "./FloatingCards";
import { Headline } from "./Headline";
import { LifecyclePill } from "./LifecyclePill";

export function LeftPanel() {
  return (
    <div
      className="relative flex flex-col justify-center overflow-hidden px-16 py-20"
      style={{ flex: "0 0 60%" }}
    >
      {/* Floating background cards */}
      <FloatingCards />

      {/* Main content */}
      <div
        id="left-inner"
        className="relative z-10 max-w-[560px]"
        style={{ willChange: "transform" }}
      >
        <Eyebrow />
        <Headline />
        <Subtext />
        <LifecyclePill />
      </div>
    </div>
  );
}

function Eyebrow() {
  return (
    <div
      id="eyebrow"
      className="mb-8 inline-flex items-center gap-2 opacity-0"
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#25D366]"
        style={{ animation: "pulse_dot 2.4s ease-in-out infinite" }}
      />
      <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
        The operating system for influencer agencies
      </span>
    </div>
  );
}

function Subtext() {
  return (
    <p
      id="subtext"
      className="mb-12 max-w-[460px] text-base leading-[1.7] text-[#6B7280] opacity-0"
    >
      Roster centralises negotiations, approvals, campaign decisions, invoices
      and payments in one intelligent workspace — so nothing slips through a
      chat thread again.
    </p>
  );
}
