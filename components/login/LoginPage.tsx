"use client";

import React, { useEffect, useState } from "react";
import { gsap } from "gsap";
import { LeftPanel } from "./LeftPanel";
import { LoginCard } from "./LoginCard";
import { MobileLoginPage } from "./MobileLoginPage";

export function LoginPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const cardsLayer = document.getElementById("cards-layer");
    const leftInner = document.getElementById("left-inner");

    const handleMouseMove = (e: MouseEvent) => {
      const xPct = e.clientX / window.innerWidth - 0.5;
      const yPct = e.clientY / window.innerHeight - 0.5;

      if (cardsLayer) {
        gsap.to(cardsLayer, {
          x: xPct * 14,
          y: yPct * 10,
          duration: 1.6,
          ease: "power2.out",
        });
      }
      if (leftInner) {
        gsap.to(leftInner, {
          x: xPct * 5,
          duration: 2,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile]);

  if (isMobile) {
    return <MobileLoginPage />;
  }

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#F7F4EE]">
      {/* Background glows */}
      <div
        className="pointer-events-none absolute -right-24 -top-28 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
          zIndex: 1,
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37,211,102,0.06) 0%, transparent 70%)",
          zIndex: 1,
        }}
      />

      {/* Left — 60% */}
      <LeftPanel />

      {/* Right — 40% */}
      <div
        className="relative z-10 flex flex-shrink-0 items-center justify-center border-l border-black/[0.07] px-8 py-10 lg:px-12"
        style={{
          flex: "0 0 40%",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.5) 0%, rgba(247,244,238,0.3) 100%)",
        }}
      >
        <LoginCard />
      </div>
    </div>
  );
}
