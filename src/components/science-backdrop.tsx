"use client";

import { motion } from "framer-motion";

/**
 * Animated scientific background: grid, drifting molecular nodes, and a DNA-like
 * helix accent. Purely decorative — hidden from assistive tech.
 */
export function ScienceBackdrop() {
  const nodes = [
    { cx: 12, cy: 20, r: 1.4, d: 0 },
    { cx: 28, cy: 64, r: 1.0, d: 1.2 },
    { cx: 46, cy: 32, r: 1.6, d: 0.6 },
    { cx: 70, cy: 18, r: 1.1, d: 1.8 },
    { cx: 84, cy: 54, r: 1.5, d: 0.9 },
    { cx: 62, cy: 76, r: 1.2, d: 2.2 },
    { cx: 90, cy: 84, r: 1.0, d: 1.4 },
  ];

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:42px_42px] opacity-[0.5] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Soft glows */}
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-medical-300/30 blur-3xl dark:bg-medical-700/20" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-medical-200/40 blur-3xl dark:bg-navy-700/30" />

      {/* Molecular network */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <g
          className="stroke-medical-400/30 dark:stroke-medical-500/20"
          strokeWidth={0.15}
        >
          <line x1="12" y1="20" x2="46" y2="32" />
          <line x1="46" y1="32" x2="70" y2="18" />
          <line x1="46" y1="32" x2="28" y2="64" />
          <line x1="70" y1="18" x2="84" y2="54" />
          <line x1="84" y1="54" x2="62" y2="76" />
          <line x1="84" y1="54" x2="90" y2="84" />
        </g>
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            className="fill-medical-500/50 dark:fill-medical-400/40"
            animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.25, 1] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: n.d,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}
      </svg>
    </div>
  );
}
