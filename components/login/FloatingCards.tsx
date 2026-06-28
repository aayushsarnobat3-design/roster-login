"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import { FLOAT_CARDS } from "../../lib/data";
import type { BadgeVariant } from "../../lib/types";

const BADGE_STYLES: Record<
  BadgeVariant,
  { bg: string; color: string; dot: string }
> = {
  green: {
    bg: "rgba(37,211,102,0.12)",
    color: "#15803d",
    dot: "#25D366",
  },
  indigo: {
    bg: "rgba(99,102,241,0.10)",
    color: "#4338ca",
    dot: "#6366F1",
  },
  amber: {
    bg: "rgba(245,158,11,0.1)",
    color: "#b45309",
    dot: "#f59e0b",
  },
};

export function FloatingCards() {
  useEffect(() => {
    FLOAT_CARDS.forEach((card, i) => {
      const el = document.getElementById(card.id);
      if (!el) return;

      gsap.set(el, { rotation: card.rotation, opacity: 0, scale: 0.96 });

      // Entrance
      gsap.to(el, {
        opacity: 1,
        scale: 1,
        duration: 0.7,
        delay: 0.8 + i * 0.12,
        ease: "power3.out",
      });

      // Vertical float
      gsap.to(el, {
        y: -(14 + i * 4),
        duration: 3.2 + i * 0.7,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: i * 0.5,
      });

      // Horizontal sway
      gsap.to(el, {
        x: (i % 2 === 0 ? 1 : -1) * 6,
        duration: 4.5 + i * 0.3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: i * 0.4,
      });
    });
  }, []);

  return (
    <div
      id="cards-layer"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      style={{ willChange: "transform" }}
    >
      {FLOAT_CARDS.map((card) => {
        const badge = BADGE_STYLES[card.badgeVariant];
        return (
          <div
            key={card.id}
            id={card.id}
            className="absolute"
            style={{
              ...card.style,
              width: card.style.width ?? "200px",
              background: "rgba(255,255,255,0.72)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.9)",
              borderRadius: "12px",
              padding: "14px 16px",
              boxShadow:
                "0 8px 32px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)",
            }}
          >
            {/* Label */}
            <p
              style={{
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#6B7280",
                marginBottom: "6px",
              }}
            >
              {card.label}
            </p>

            {/* Title */}
            {card.title && (
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111111",
                  marginBottom: "3px",
                }}
              >
                {card.title}
              </p>
            )}

            {/* Value */}
            {card.value && (
              <p
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color:
                    card.badgeVariant === "green" ? "#15803d" : "#111111",
                  marginBottom: "4px",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {card.value}
              </p>
            )}

            {/* Sub */}
            {card.sub && (
              <p style={{ fontSize: "11px", color: "#6B7280" }}>{card.sub}</p>
            )}

            {/* Body text */}
            {card.body && (
              <p
                style={{
                  fontSize: "12px",
                  color: "#111111",
                  lineHeight: 1.5,
                  marginTop: "4px",
                }}
              >
                {card.body}
              </p>
            )}

            {/* Badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "10px",
                fontWeight: 600,
                padding: "3px 8px",
                borderRadius: "20px",
                marginTop: "8px",
                background: badge.bg,
                color: badge.color,
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: badge.dot,
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
              {card.badge}
            </span>
          </div>
        );
      })}
    </div>
  );
}
