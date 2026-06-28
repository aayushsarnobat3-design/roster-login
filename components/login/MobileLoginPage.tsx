"use client";

import React from "react";
import { LoginCard } from "./LoginCard";
import { LifecyclePill } from "./LifecyclePill";

export function MobileLoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EE] px-5 py-10">
      {/* Mobile top strip */}
      <div className="mb-8 flex flex-col items-center text-center">
        <div
          className="mb-3 inline-flex items-center gap-2"
          style={{ opacity: 1 }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#25D366]"
            style={{ animation: "pulse_dot 2.4s ease-in-out infinite" }}
          />
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
            Influencer agency OS
          </span>
        </div>

        <h1
          className="mb-4 text-[32px] leading-[1.12]"
          style={{
            fontFamily:
              "var(--font-instrument), 'Instrument Serif', Georgia, serif",
            fontWeight: 400,
            letterSpacing: "-0.02em",
            color: "#111111",
          }}
        >
          Deals shouldn&apos;t live
          <br />
          in{" "}
          <span className="whatsapp-word" style={{ color: "#111111" }}>
            WhatsApp
          </span>
          .
        </h1>

        <div className="mb-6 overflow-x-auto">
          <LifecyclePill />
        </div>
      </div>

      {/* Login card takes full width on mobile */}
      <div className="flex justify-center">
        <LoginCard />
      </div>
    </div>
  );
}
