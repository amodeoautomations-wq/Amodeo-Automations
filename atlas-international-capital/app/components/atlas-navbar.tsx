"use client";

import { motion } from "framer-motion";

const navItems = ["Home", "Solutions", "Global Markets", "About", "Insights", "Contact"];

export function AtlasNavbar() {
  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0A]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="flex flex-col leading-none">
          <span className="text-[1.05rem] font-semibold uppercase tracking-[0.38em] text-[#BFA46F]">
            ATLAS
          </span>
          <span className="mt-1 text-[0.64rem] uppercase tracking-[0.35em] text-slate-400">
            International Capital
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[0.72rem] font-medium uppercase tracking-[0.28em] text-slate-300 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="transition-colors duration-300 hover:text-[#BFA46F]"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#"
          className="rounded-full border border-[#BFA46F]/50 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#F3E8C7] transition-all duration-300 hover:border-[#BFA46F] hover:bg-[#BFA46F] hover:text-[#0A0A0A]"
        >
          Schedule Consultation
        </a>
      </div>
    </motion.header>
  );
}
