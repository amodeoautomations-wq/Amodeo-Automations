"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";

const blocks = [
  {
    title: "Built Around Your Business",
    description:
      "Every company operates differently. We take the time to understand your workflow before designing systems that fit the way your business actually runs.",
    align: "left",
  },
  {
    title: "Automation With Purpose",
    description:
      "Technology should solve real problems, not create new ones. Every automation we build is designed to save time, reduce repetitive work, and improve the customer experience.",
    align: "right",
  },
  {
    title: "Designed To Grow",
    description:
      "From a simple business website to AI-powered workflows, every solution is built with scalability in mind so it can evolve alongside your business.",
    align: "left",
  },
  {
    title: "A Long-Term Partner",
    description:
      "Launching is only the beginning. We continue improving, expanding, and refining your systems as your business grows and new opportunities emerge.",
    align: "right",
  },
];

function EditorialBlock({ block, index }: { block: (typeof blocks)[number]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const isRight = block.align === "right";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.75, ease: "easeOut", delay: index * 0.08 }}
      className="py-12 sm:py-16"
    >
      <div className="h-px w-full bg-white/10" />
      <div className={`mt-12 flex flex-col gap-6 ${isRight ? "items-end text-right" : "items-start text-left"}`}>
        <motion.h3
          className="max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.08 + 0.1 }}
        >
          {block.title}
        </motion.h3>
        <motion.p
          className="max-w-3xl text-lg leading-8 text-zinc-400 sm:text-xl"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.08 + 0.16 }}
        >
          {block.description}
        </motion.p>
      </div>
    </motion.div>
  );
}

export function Industries() {
  return (
    <section id="why-amodeo" className="border-t border-white/10 bg-black/80 py-24 sm:py-28 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">OUR APPROACH</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Simple.
            <br />
            <span className="text-emerald-400">Scalable.</span>
            <br />
            Built to Last.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            We build modern websites, AI employees, and intelligent automations that eliminate repetitive work, streamline operations, and help businesses grow with confidence.
          </p>
        </motion.div>

        <div className="mx-auto mt-16 max-w-5xl">
          {blocks.map((block, index) => (
            <EditorialBlock key={block.title} block={block} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto mt-16 max-w-4xl text-center"
        >
          <p className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            "We don't just build websites.
            <br />
            We build <span className="text-emerald-400">systems</span> that help businesses run better."
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
