"use client";

import { motion } from "framer-motion";

const particles = [
  { left: "12%", top: "18%", delay: 0 },
  { left: "24%", top: "34%", delay: 3.2 },
  { left: "76%", top: "22%", delay: 6.4 },
  { left: "84%", top: "42%", delay: 1.8 },
  { left: "18%", top: "72%", delay: 4.7 },
  { left: "68%", top: "68%", delay: 7.6 },
  { left: "58%", top: "12%", delay: 2.4 },
  { left: "90%", top: "74%", delay: 5.1 },
  { left: "32%", top: "86%", delay: 8.3 },
  { left: "44%", top: "30%", delay: 6.9 },
  { left: "82%", top: "16%", delay: 4.2 },
  { left: "14%", top: "50%", delay: 7.2 },
];

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050505]"
    >
      <div className="absolute inset-0 bg-[#050505]" />

      <motion.div
        className="absolute left-[54%] top-[12%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(24,220,164,0.18) 0%, rgba(24,220,164,0.04) 48%, transparent 72%)" }}
        animate={{
          x: [0, 8, -6, 0],
          y: [0, -10, 8, 0],
          scale: [1, 1.02, 0.98, 1],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-[12%] top-[18%] h-[20rem] w-[20rem] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(24,220,164,0.08) 0%, transparent 70%)" }}
        animate={{
          x: [0, -10, 8, 0],
          y: [0, 6, -8, 0],
          scale: [1, 1.03, 0.97, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.8) 0 1px, transparent 1px 120px), repeating-linear-gradient(180deg, rgba(255,255,255,0.8) 0 1px, transparent 1px 120px)",
        }}
      />

      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" fill="white" />
        </svg>
      </div>

      <div className="absolute left-0 top-0 h-full w-[26%] opacity-[0.035] blur-[90px]"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.4), transparent 70%)" }}
      />
      <div className="absolute right-0 top-0 h-full w-[26%] opacity-[0.035] blur-[90px]"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.4), transparent 70%)" }}
      />

      <div className="absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.95)]" />

      {particles.map((particle, index) => (
        <motion.div
          key={`${particle.left}-${particle.top}`}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            left: particle.left,
            top: particle.top,
            backgroundColor: "rgba(255,255,255,0.7)",
            boxShadow: "0 0 10px rgba(24,220,164,0.2)",
          }}
          animate={{
            x: [0, 10, -6, 0],
            y: [0, -6, 5, 0],
            opacity: [0.3, 0.85, 0.4, 0.3],
            scale: [0.9, 1.1, 0.95, 0.9],
          }}
          transition={{
            duration: 12 + index * 1.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}

      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 18% 20%, rgba(24,220,164,0.08), transparent 34%)",
            "radial-gradient(circle at 82% 16%, rgba(24,220,164,0.07), transparent 36%)",
            "radial-gradient(circle at 18% 20%, rgba(24,220,164,0.08), transparent 34%)",
          ],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
