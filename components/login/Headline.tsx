"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";

export function Headline() {
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.to("#eyebrow", { opacity: 1, y: 0, duration: 0.6 }, 0.2)
      .to("#headline", { opacity: 1, y: 0, duration: 0.7 }, 0.4)
      .to("#subtext", { opacity: 1, y: 0, duration: 0.6 }, 0.7)
      .to("#lifecycle", { opacity: 1, y: 0, duration: 0.5 }, 0.9);

    gsap.set(["#eyebrow", "#headline", "#subtext", "#lifecycle"], { y: 20 });
  }, []);

  return (
    <h1
      id="headline"
      className="mb-7 opacity-0"
      style={{
        fontFamily: "var(--font-instrument), 'Instrument Serif', Georgia, serif",
        fontSize: "clamp(38px, 4vw, 56px)",
        fontWeight: 400,
        lineHeight: 1.12,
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
      <br />
      They should live forever.
    </h1>
  );
}
