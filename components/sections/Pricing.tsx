"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="featured-work" className="border-t border-white/10 bg-black/80 py-24 sm:py-28 lg:py-32">
      <Container>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 22 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">FEATURED WORK</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Real Businesses.
            <br />
            Real Solutions.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Every project is built with one goal in mind: creating systems that help businesses grow more efficiently.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto mt-16 max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]"
        >
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[360px] overflow-hidden bg-zinc-950/70 sm:min-h-[460px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(24,220,164,0.16),_transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_60%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.06)_35%,transparent_70%)]" />
              <motion.div
                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center"
                initial={{ scale: 1.05, opacity: 0.9 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <div className="relative flex h-full flex-col justify-between p-8 sm:p-10 lg:p-12">
                <div className="max-w-xs rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[10px] uppercase tracking-[0.32em] text-zinc-300 backdrop-blur">
                  Phoenix Detailing
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-400">Industry</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Luxury Auto Detailing
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                <div className="h-px w-full bg-white/10" />
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">The Challenge</p>
                    <p className="mt-4 text-base leading-8 text-zinc-400">
                      Phoenix Detailing needed a premium digital presence that reflected the quality of their work while making it easier for customers to discover services and book appointments.
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">The Solution</p>
                    <ul className="mt-4 space-y-3 text-base text-zinc-300">
                      <li className="flex items-center gap-3">
                        <span className="text-emerald-300">✓</span>
                        <span>Custom Website</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-emerald-300">✓</span>
                        <span>Responsive Design</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-emerald-300">✓</span>
                        <span>Premium Branding</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-emerald-300">✓</span>
                        <span>Booking Integration</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-emerald-300">✓</span>
                        <span>Foundation for AI Automations</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-10 h-px w-full bg-white/10" />

                <div className="mt-8">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">The Outcome</p>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-400">
                    A modern online experience designed to increase customer trust, improve conversions, and support future automation as the business grows.
                  </p>
                </div>
              </div>

              <motion.a
                href="#featured-work"
                onClick={(event) => {
                  event.preventDefault();
                  const target = document.getElementById("featured-work");
                  if (!target) return;
                  const top = target.getBoundingClientRect().top + window.scrollY - 96;
                  window.scrollTo({ top, behavior: "smooth" });
                }}
                whileHover={{ x: 4, color: "#7fffd4" }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="mt-10 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.24em] text-emerald-300"
              >
                <span>View Project</span>
                <span className="text-emerald-300">→</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto mt-20 max-w-3xl text-center"
        >
          <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Your Business Could Be Next.
          </h3>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
            We're actively partnering with businesses ready to modernize their operations with custom websites, AI employees, and intelligent automations.
          </p>
          <motion.a
            href="tel:+18885416125"
            whileHover={{ y: -2, boxShadow: "0 10px 24px rgba(24,220,164,0.16)" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mt-10 inline-flex items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-6 py-3 text-sm font-medium uppercase tracking-[0.24em] text-emerald-300"
          >
            Book Your Free Strategy Call
          </motion.a>
        </motion.div>
      </Container>
    </section>
  );
}
