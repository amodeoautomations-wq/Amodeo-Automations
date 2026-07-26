"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";

const steps = [
  { title: "Website Visitor", description: "Potential customer lands on your website." },
  { title: "AI Assistant", description: "Answers questions instantly and qualifies the lead." },
  { title: "Lead Captured", description: "Customer information is collected automatically." },
  { title: "Appointment Booked", description: "Books directly into your calendar." },
  { title: "Follow-Up Sent", description: "Email and SMS confirmations are delivered automatically." },
];

function StepBadge({ active, label }: { active: boolean; label: string }) {
  return (
    <motion.span
      className="relative flex h-5 w-5 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-[10px] font-medium uppercase tracking-[0.24em] text-emerald-300"
      animate={{
        scale: active ? 1.02 : 1,
        opacity: active ? 1 : 0.82,
        boxShadow: active ? "0 0 0 4px rgba(24, 220, 164, 0.08)" : "0 0 0 0 rgba(24,220,164,0)"
      }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <motion.span
        className="absolute inset-0 rounded-full border border-emerald-400/20"
        animate={{ scale: active ? [1, 1.15, 1] : 1, opacity: active ? [0.3, 0.05, 0.3] : 0.2 }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <span>{label}</span>
    </motion.span>
  );
}

export function HeroWorkflow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "detail">("idle");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % steps.length);
      setPhase("detail");
      window.setTimeout(() => setPhase("idle"), 1300);
    }, 2200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <Card className="relative overflow-hidden border-white/10 bg-black/70 p-8 sm:p-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(24,220,164,0.12),_transparent_32%)]" />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Your Business In Motion</p>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-emerald-300">
            <motion.span
              className="h-2 w-2 rounded-full bg-emerald-400"
              animate={{ scale: [1, 1.22, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
            Active
          </span>
        </div>
        <div className="space-y-3">
          {steps.map((step, index) => {
            const isActive = index === activeIndex;

            return (
              <motion.div
                key={step.title}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_8px_20px_rgba(0,0,0,0.2)]"
                animate={{
                  y: isActive ? -2 : 0,
                  scale: isActive ? 1.005 : 1,
                  borderColor: isActive ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.1)",
                  boxShadow: isActive
                    ? "inset 0 1px 0 rgba(255,255,255,0.08), 0 10px 24px rgba(0,0,0,0.26)"
                    : "inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 20px rgba(0,0,0,0.2)",
                  backgroundColor: isActive ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.03)",
                }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-zinc-100">{step.title}</div>
                    <div className="mt-1 text-xs text-zinc-500">{step.description}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <AnimatePresence mode="wait">
                      {isActive && phase === "detail" && step.title === "Website Visitor" ? (
                        <motion.div
                          key="browser"
                          initial={{ opacity: 0, x: 4 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -4 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] uppercase tracking-[0.24em] text-zinc-400"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Load
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                    <AnimatePresence mode="wait">
                      {isActive && phase === "detail" && step.title === "AI Assistant" ? (
                        <motion.div
                          key="typing"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1"
                        >
                          <motion.span className="h-1.5 w-1.5 rounded-full bg-emerald-400" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }} />
                          <motion.span className="h-1.5 w-1.5 rounded-full bg-emerald-400" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.1, repeat: Infinity, delay: 0.2, ease: "easeInOut" }} />
                          <motion.span className="h-1.5 w-1.5 rounded-full bg-emerald-400" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.1, repeat: Infinity, delay: 0.4, ease: "easeInOut" }} />
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                    <AnimatePresence mode="wait">
                      {isActive && phase === "detail" && step.title === "Lead Captured" ? (
                        <motion.div
                          key="check"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="flex h-5 w-5 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-400/10 text-[10px] text-emerald-300"
                        >
                          ✓
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                    <AnimatePresence mode="wait">
                      {isActive && phase === "detail" && step.title === "Appointment Booked" ? (
                        <motion.div
                          key="calendar"
                          initial={{ opacity: 0, x: 4 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -4 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] uppercase tracking-[0.24em] text-zinc-400"
                        >
                          <span className="text-emerald-300">▣</span>
                          Booked
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                    <AnimatePresence mode="wait">
                      {isActive && phase === "detail" && step.title === "Follow-Up Sent" ? (
                        <motion.div
                          key="sent"
                          initial={{ opacity: 0, x: 6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -6 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.24em] text-emerald-300"
                        >
                          Sent ✓
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                    <motion.span
                      className="ml-2 text-[11px] uppercase tracking-[0.24em] text-emerald-300"
                      animate={{ color: isActive ? "#7fffd4" : "#18dca4" }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      0{index + 1}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
