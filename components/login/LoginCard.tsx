"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { RosterLogo } from "./RosterLogo";
import { GoogleIcon } from "./GoogleIcon";

export function LoginCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, delay: 0.5, ease: "power4.out" }
    );
  }, []);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    // Auth logic goes here
  };

  return (
    <div
      ref={cardRef}
      className="w-full max-w-[380px] opacity-0"
      style={{
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,1)",
        borderRadius: "24px",
        padding: "40px 36px",
        boxShadow: "0 24px 64px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06)",
      }}
    >
      {/* Logo */}
      <RosterLogo />

      {/* Heading */}
      <h2
        className="mb-1.5"
        style={{
          fontFamily:
            "var(--font-instrument), 'Instrument Serif', Georgia, serif",
          fontSize: "26px",
          fontWeight: 400,
          color: "#111111",
          letterSpacing: "-0.01em",
        }}
      >
        Welcome back
      </h2>
      <p className="mb-7 text-[13px] leading-relaxed text-[#6B7280]">
        Sign in to your agency workspace.
      </p>

      {/* Form */}
      <form onSubmit={handleSignIn} noValidate>
        <div className="mb-3.5">
          <label
            htmlFor="email"
            className="mb-1.5 block text-[12px] font-medium tracking-[0.01em] text-[#6B7280]"
          >
            Work email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@agency.com"
            autoComplete="email"
            className="login-input h-[42px] w-full rounded-[10px] border border-black/[0.08] bg-[#F7F4EE] px-3.5 text-sm font-normal text-[#111111] placeholder:text-[#6B7280]/50 transition-all duration-200"
          />
        </div>

        <div className="mb-2">
          <label
            htmlFor="password"
            className="mb-1.5 block text-[12px] font-medium tracking-[0.01em] text-[#6B7280]"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••••"
            autoComplete="current-password"
            className="login-input h-[42px] w-full rounded-[10px] border border-black/[0.08] bg-[#F7F4EE] px-3.5 text-sm font-normal text-[#111111] placeholder:text-[#6B7280]/50 transition-all duration-200"
          />
        </div>

        {/* Forgot password */}
        <div className="mb-5 flex justify-end">
          <a
            href="#"
            className="text-[12px] font-medium text-[#6366F1] transition-opacity duration-150 hover:opacity-70"
          >
            Forgot password?
          </a>
        </div>

        {/* Sign In */}
        <motion.button
          type="submit"
          whileHover={{ y: -1, boxShadow: "0 4px 16px rgba(0,0,0,0.18)" }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className="w-full rounded-[10px] bg-[#111111] py-2.5 text-sm font-semibold tracking-[0.01em] text-white transition-colors duration-200 hover:bg-[#222222]"
          style={{ height: "44px" }}
        >
          Sign in
        </motion.button>
      </form>

      {/* Divider */}
      <div className="my-[18px] flex items-center gap-3">
        <div className="h-px flex-1 bg-black/[0.08]" />
        <span className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#6B7280]">
          or
        </span>
        <div className="h-px flex-1 bg-black/[0.08]" />
      </div>

      {/* Google */}
      <motion.button
        type="button"
        whileHover={{
          y: -1,
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          borderColor: "rgba(17,17,17,0.14)",
        }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15 }}
        className="flex h-[44px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-black/[0.08] bg-white text-sm font-medium text-[#111111]"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}
      >
        <GoogleIcon />
        Continue with Google
      </motion.button>

      {/* Access note */}
      <p className="mt-6 text-center text-xs leading-relaxed text-[#6B7280]">
        Need access?{" "}
        <span className="font-medium text-[#374151]">
          Contact your agency administrator.
        </span>
      </p>
    </div>
  );
}
