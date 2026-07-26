"use client";

import { motion } from "framer-motion";
import { AtlasNavbar } from "./components/atlas-navbar";
import { AtlasHeroPanel } from "./components/atlas-hero-panel";
import { TrustedBy } from "./components/trusted-by";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(191,164,111,0.1),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(16,26,44,0.85),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:90px_90px]" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 20%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.06), transparent 24%), radial-gradient(circle at 50% 80%, rgba(191,164,111,0.04), transparent 26%)",
            backgroundSize: "cover",
          }}
        />

        <AtlasNavbar />

        <main className="relative mx-auto flex max-w-7xl flex-col px-6 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-20">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center rounded-full border border-[#BFA46F]/30 bg-[#BFA46F]/10 px-4 py-2 text-[0.69rem] font-medium uppercase tracking-[0.3em] text-[#D8C18D]">
                Global Financial Solutions
              </div>

              <h1
                className="mt-8 text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl"
                style={{ fontFamily: "var(--font-cormorant-garamond)" }}
              >
                Connecting Capital.
                <br />
                Creating Opportunity.
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
                Atlas International Capital provides strategic financial solutions,
                international banking relationships, and global capital expertise for
                businesses, institutions, and private clients around the world.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#"
                  className="rounded-full bg-[#BFA46F] px-7 py-3 text-center text-sm font-semibold uppercase tracking-[0.22em] text-[#0A0A0A] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Schedule Consultation
                </a>
                <a
                  href="#"
                  className="rounded-full border border-white/20 px-7 py-3 text-center text-sm font-semibold uppercase tracking-[0.22em] text-slate-200 transition-all duration-300 hover:border-[#BFA46F] hover:text-[#BFA46F]"
                >
                  Learn More
                </a>
              </div>
            </div>

            <AtlasHeroPanel />
          </motion.section>

          <TrustedBy />

          <section className="mt-10 grid gap-4 lg:grid-cols-3">
            {[
              {
                title: "Private Wealth",
                body: "Discretionary advisory, multi-jurisdiction structuring, and bespoke capital deployment for family offices and select private clients.",
              },
              {
                title: "Corporate Finance",
                body: "Strategic guidance for cross-border transactions, capital planning, and long-term balance sheet resilience.",
              },
              {
                title: "Institutional Advisory",
                body: "Institutional-grade insight for counterparties, fiduciaries, and global partners navigating complex markets.",
              },
            ].map((item) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="rounded-[24px] border border-white/10 bg-[#101A2C]/70 p-6"
              >
                <p className="text-[0.68rem] uppercase tracking-[0.3em] text-[#BFA46F]">
                  {item.title}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.body}</p>
              </motion.article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
