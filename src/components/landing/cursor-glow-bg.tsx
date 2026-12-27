"use client";

import { useEffect, useRef } from "react";

export function CursorGlowBg() {
  const glowRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const target = { x: window.innerWidth * 0.35, y: window.innerHeight * 0.3 };
    const primary = { x: target.x, y: target.y };
    const trail = { x: target.x, y: target.y };
    let active = false;
    let rafId = 0;

    function applyPositions() {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${primary.x - 260}px, ${primary.y - 260}px, 0)`;
        glowRef.current.style.opacity = active ? "1" : "0.55";
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trail.x - 180}px, ${trail.y - 180}px, 0)`;
        trailRef.current.style.opacity = active ? "0.9" : "0.4";
      }
      if (gridRef.current) {
        const mask = `radial-gradient(320px circle at ${primary.x}px ${primary.y}px, rgba(0,0,0,0.85) 0%, transparent 75%)`;
        gridRef.current.style.webkitMaskImage = mask;
        gridRef.current.style.maskImage = mask;
      }
    }

    function tick() {
      primary.x += (target.x - primary.x) * 0.14;
      primary.y += (target.y - primary.y) * 0.14;
      trail.x += (target.x - trail.x) * 0.06;
      trail.y += (target.y - trail.y) * 0.06;
      applyPositions();
      rafId = window.requestAnimationFrame(tick);
    }

    function handleMove(e: PointerEvent) {
      target.x = e.clientX;
      target.y = e.clientY;
      active = true;
    }

    function handleLeave() {
      active = false;
    }

    applyPositions();
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Static Ambient Mesh Orbs */}
      <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />
      <div className="absolute right-0 top-1/4 h-[28rem] w-[28rem] rounded-full bg-orange-300/25 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />

      {/* Interactive Dot Grid revealed behind cursor */}
      <div
        ref={gridRef}
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(rgba(79, 70, 229, 0.28) 1.5px, transparent 1.5px)",
          backgroundSize: "26px 26px",
          WebkitMaskImage:
            "radial-gradient(320px circle at 35% 30%, rgba(0,0,0,0.85) 0%, transparent 75%)",
          maskImage:
            "radial-gradient(320px circle at 35% 30%, rgba(0,0,0,0.85) 0%, transparent 75%)",
        }}
      />

      {/* Primary Cursor-Following Indigo/Violet Spotlight */}
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[520px] w-[520px] rounded-full opacity-55 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(168,85,247,0.12) 40%, transparent 70%)",
          filter: "blur(36px)",
        }}
      />

      {/* Secondary Lagging Coral-Orange Aura */}
      <div
        ref={trailRef}
        className="absolute left-0 top-0 h-[360px] w-[360px] rounded-full opacity-40 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.2) 0%, rgba(251,191,36,0.1) 45%, transparent 70%)",
          filter: "blur(42px)",
        }}
      />
    </div>
  );
}
