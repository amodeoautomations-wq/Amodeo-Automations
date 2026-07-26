"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";

const services = [
  {
    title: "Custom Websites",
    description:
      "High-performance websites built to convert visitors into customers while reflecting your brand with speed, clarity, and modern design.",
    cta: "Learn More →",
    align: "left",
    illustration: "website",
  },
  {
    title: "AI Employees",
    description:
      "Deploy AI assistants that answer questions, qualify leads, schedule appointments, and provide support around the clock.",
    cta: "Learn More →",
    align: "right",
    illustration: "ai",
  },
  {
    title: "Business Automations",
    description:
      "Connect the software you already use to eliminate repetitive work, automate follow-ups, and streamline operations from start to finish.",
    cta: "Learn More →",
    align: "left",
    illustration: "automation",
  },
];

function ServiceIllustration({ type }: { type: string }) {
  const baseClasses = "relative h-[280px] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]";

  if (type === "website") {
    return (
      <motion.div
        className={baseClasses}
        animate={{ y: [0, -4, 0], rotate: [0, -0.3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(24,220,164,0.14),_transparent_34%)]" />
        <div className="absolute left-[8%] top-[12%] h-[76%] w-[84%] rounded-[26px] border border-white/10 bg-[#060606]/95 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <div className="mt-4 flex items-center justify-between rounded-[14px] border border-white/10 bg-white/[0.025] px-3 py-2">
            <div className="h-[8px] w-[28%] rounded-full bg-white/10" />
            <div className="flex gap-2">
              <div className="h-[8px] w-[26px] rounded-full bg-white/10" />
              <div className="h-[8px] w-[26px] rounded-full bg-emerald-400/20" />
            </div>
          </div>
          <div className="mt-5 rounded-[18px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4">
            <div className="flex items-center justify-between">
              <div className="h-[10px] w-[34%] rounded-full bg-white/10" />
              <div className="h-[10px] w-[20%] rounded-full bg-emerald-400/20" />
            </div>
            <div className="mt-5 max-w-[72%] text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-300">Luxury services</div>
            <div className="mt-3 max-w-[88%] text-[18px] font-semibold leading-6 text-white">
              A premium website that feels as polished as the business behind it.
            </div>
            <div className="mt-3 max-w-[82%] text-[11px] leading-5 text-zinc-500">
              Custom design, thoughtful messaging, and conversion-focused pages that guide visitors with clarity.
            </div>
            <a
              href="tel:+18885416125"
              className="mt-4 inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-emerald-300 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-emerald-400/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Book now
            </a>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-[16px] border border-white/10 bg-white/[0.03] p-3">
              <div className="h-[8px] w-[44%] rounded-full bg-white/10" />
              <div className="mt-2 h-[8px] w-[78%] rounded-full bg-white/10" />
            </div>
            <div className="rounded-[16px] border border-emerald-400/20 bg-emerald-400/10 p-3">
              <div className="h-[8px] w-[54%] rounded-full bg-emerald-400/30" />
              <div className="mt-2 h-[8px] w-[66%] rounded-full bg-emerald-400/30" />
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  if (type === "ai") {
    return (
      <motion.div
        className={baseClasses}
        animate={{ y: [0, -3, 0], rotate: [0, 0.2, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(24,220,164,0.14),_transparent_34%)]" />
        <div className="absolute left-[12%] top-[14%] h-[72%] w-[76%] rounded-[24px] border border-white/10 bg-[#080808]/95 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <div className="mt-4 space-y-3">
            <div className="rounded-[14px] border border-white/10 bg-white/[0.03] px-3 py-2">
              <div className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">Customer</div>
              <div className="mt-1 text-[12px] leading-5 text-zinc-300">"I'd like a quote for ceramic coating."</div>
            </div>
            <div className="rounded-[14px] border border-emerald-400/20 bg-emerald-400/10 px-3 py-2">
              <div className="text-[10px] uppercase tracking-[0.24em] text-emerald-300">AI</div>
              <div className="mt-1 text-[12px] leading-5 text-zinc-200">"Absolutely. What vehicle do you have?"</div>
            </div>
            <div className="rounded-[14px] border border-white/10 bg-white/[0.03] px-3 py-2">
              <div className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">Customer</div>
              <div className="mt-1 text-[12px] leading-5 text-zinc-300">"2023 BMW M3"</div>
            </div>
            <div className="rounded-[14px] border border-emerald-400/20 bg-emerald-400/10 px-3 py-2">
              <div className="text-[10px] uppercase tracking-[0.24em] text-emerald-300">AI</div>
              <div className="mt-1 text-[12px] leading-5 text-zinc-200">"Great. I have availability this Thursday at 2:00 PM."</div>
            </div>
            <div className="flex items-center gap-2 rounded-[14px] border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Appointment confirmed
            </div>
          </div>
        </div>
        <motion.div
          className="absolute bottom-[17%] left-[22%] flex gap-1 rounded-full border border-white/10 bg-black/70 px-2 py-1"
          animate={{ opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={baseClasses}
      animate={{ y: [0, -4, 0], rotate: [0, 0.2, 0] }}
      transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(24,220,164,0.12),_transparent_38%)]" />
      <div className="absolute left-[12%] top-[14%] h-[72%] w-[76%] rounded-[24px] border border-white/10 bg-[#080808]/95 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
        <div className="flex items-center justify-between">
          <div className="h-[10px] w-[24%] rounded-full bg-white/10" />
          <div className="h-[10px] w-[18%] rounded-full bg-emerald-400/20" />
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex-1 rounded-[16px] border border-white/10 bg-white/[0.03] p-3">
            <div className="text-[10px] uppercase tracking-[0.24em] text-zinc-500">Website</div>
            <div className="mt-1 h-[8px] w-[62%] rounded-full bg-white/10" />
          </div>
          <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">↗</div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] border border-emerald-400/20 bg-emerald-400/10 text-[12px] text-emerald-300">AI</div>
          <div className="flex-1 rounded-[14px] border border-white/10 bg-white/[0.03] p-3">
            <div className="h-[8px] w-[54%] rounded-full bg-white/10" />
            <div className="mt-2 h-[8px] w-[84%] rounded-full bg-white/10" />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] border border-emerald-400/20 bg-emerald-400/10 text-[12px] text-emerald-300">CRM</div>
          <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] border border-emerald-400/20 bg-emerald-400/10 text-[12px] text-emerald-300">CAL</div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] border border-emerald-400/20 bg-emerald-400/10 text-[12px] text-emerald-300">SMS</div>
          <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] border border-emerald-400/20 bg-emerald-400/10 text-[12px] text-emerald-300">C</div>
        </div>
        <div className="mt-5 flex items-center justify-between rounded-[16px] border border-white/10 bg-white/[0.03] px-3 py-2">
          <div className="h-[8px] w-[38%] rounded-full bg-white/10" />
          <div className="h-[8px] w-[18%] rounded-full bg-emerald-400/20" />
        </div>
      </div>
      <div className="absolute right-[8%] top-[14%] h-[52px] w-[52px] rounded-full border border-emerald-400/20 bg-emerald-400/10" />
      <div className="absolute bottom-[10%] right-[14%] h-[42px] w-[42px] rounded-full border border-white/10 bg-white/[0.03]" />
    </motion.div>
  );
}

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="services" className="border-t border-white/10 bg-black/80 py-24 sm:py-28 lg:py-32">
      <Container>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">OUR SERVICES</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Everything Your Business Needs to Scale.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            We build intelligent systems that help businesses attract more customers, automate repetitive work, and operate more efficiently.
          </p>
        </motion.div>

        <div className="mt-20 space-y-20 lg:space-y-24">
          {services.map((service, index) => {
            const isReversed = service.align === "right";

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.08 }}
                className={`grid items-center gap-10 lg:grid-cols-2 ${isReversed ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <div className="max-w-xl">
                  <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-lg leading-8 text-zinc-400">{service.description}</p>
                  <motion.a
                    href="#contact"
                    onClick={(event) => {
                      event.preventDefault();
                      const target = document.getElementById("contact");
                      if (!target) return;
                      const top = target.getBoundingClientRect().top + window.scrollY - 96;
                      window.scrollTo({ top, behavior: "smooth" });
                    }}
                    whileHover={{ x: 4, color: "#7fffd4" }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="group mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.24em] text-emerald-300"
                    style={{ cursor: "pointer" }}
                  >
                    <span>{service.cta}</span>
                    <span className="inline-block h-px w-0 bg-emerald-300 transition-[width] duration-200 ease-out group-hover:w-5" aria-hidden="true" />
                    <span className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
                  </motion.a>
                </div>

                <motion.div
                  initial={{ y: 10, opacity: 0.96 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  whileHover={{ y: -3, scale: 1.005, boxShadow: "0 18px 44px rgba(0,0,0,0.3)" }}
                  className="w-full"
                >
                  <ServiceIllustration type={service.illustration} />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
