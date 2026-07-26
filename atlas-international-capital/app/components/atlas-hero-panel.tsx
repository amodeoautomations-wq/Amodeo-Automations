"use client";

import { motion } from "framer-motion";

export function AtlasHeroPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
      className="relative overflow-hidden rounded-[32px] border border-[#BFA46F]/20 bg-[linear-gradient(135deg,rgba(16,26,44,0.92),rgba(10,10,10,0.98))] p-8 shadow-[0_0_80px_rgba(0,0,0,0.45)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(191,164,111,0.14),transparent_42%)]" />
      <div className="relative flex h-full min-h-[320px] flex-col justify-between">
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.35em] text-[#BFA46F]">
            Global Portfolio
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">
            International Markets
          </h3>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
            A discreet platform for capital strategy, private advisory, and
            cross-border relationships across the world’s leading financial
            centers.
          </p>
        </div>

        <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span>Capital Strategy</span>
            <span className="text-white">Disciplined</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span>Cross-Border Advisory</span>
            <span className="text-white">Integrated</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Client Relationships</span>
            <span className="text-white">Long-Term</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
