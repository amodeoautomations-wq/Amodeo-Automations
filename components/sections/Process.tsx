"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";

const steps = [
  {
    title: "Book a Strategy Call",
    description:
      "We learn about your business, your current workflow, and the opportunities where automation can save time and increase revenue.",
  },
  {
    title: "Build Your Blueprint",
    description:
      "We design a custom strategy tailored to your goals, identifying the right website, AI systems, and automations for your business.",
  },
  {
    title: "Develop & Integrate",
    description:
      "We build your website, connect your software, configure AI assistants, and integrate everything into one seamless workflow.",
  },
  {
    title: "Launch & Optimize",
    description:
      "After launch, we monitor performance, refine automations, and continue improving your systems as your business grows.",
  },
];

function TimelineStep({ step, index }: { step: (typeof steps)[number]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.08 }}
      whileHover={{ y: -2, scale: 1.002 }}
      className="group relative pl-16 sm:pl-20"
    >
      <motion.div
        className="absolute left-0 top-1.5 flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/25 bg-black/90 shadow-[0_0_0_1px_rgba(24,220,164,0.08)]"
        animate={isInView ? { boxShadow: ["0 0 0 0 rgba(24,220,164,0.08)", "0 0 0 10px rgba(24,220,164,0.02)", "0 0 0 0 rgba(24,220,164,0.08)"] } : { boxShadow: "0 0 0 0 rgba(24,220,164,0.08)" }}
        transition={{ duration: 1.6, ease: "easeInOut", delay: index * 0.08 }}
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-emerald-300">0{index + 1}</span>
      </motion.div>

      <div className="border-b border-white/10 pb-10 sm:pb-12">
        <motion.h3
          className="text-xl font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-emerald-200"
          animate={isInView ? { opacity: 1 } : { opacity: 0.95 }}
        >
          {step.title}
        </motion.h3>
        <p className="mt-3 max-w-2xl text-base leading-8 text-zinc-400">{step.description}</p>
      </div>
    </motion.div>
  );
}

export function Process() {
  const lineRef = useRef(null);
  const isLineInView = useInView(lineRef, { once: true, amount: 0.2 });

  return (
    <section id="journey" className="border-t border-white/10 bg-black/80 py-24 sm:py-28 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">YOUR JOURNEY</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            From First Conversation to Full Automation.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Our process is designed to be simple, collaborative, and focused on delivering systems that create measurable business results.
          </p>
        </motion.div>

        <div className="relative mx-auto mt-16 max-w-4xl">
          <motion.div
            ref={lineRef}
            className="absolute left-[21px] top-0 h-full w-px bg-gradient-to-b from-emerald-400/0 via-emerald-400/35 to-emerald-400/0 sm:left-[24px]"
            initial={{ scaleY: 0, opacity: 0.2 }}
            animate={isLineInView ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0.2 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-6 sm:space-y-8">
            {steps.map((step, index) => (
              <TimelineStep key={step.title} step={step} index={index} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
