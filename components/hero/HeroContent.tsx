"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

function scrollToSection(targetId: string) {
  if (typeof window === "undefined") return;

  const target = document.getElementById(targetId);
  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top, behavior: "smooth" });
}

export function HeroContent() {
  return (
    <div className="max-w-2xl">
      <Badge>AI • AUTOMATION • CUSTOM WEBSITES</Badge>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-7xl">
        Build a Business
        <span className="block text-emerald-400">That Runs Itself.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400 sm:text-xl">
        We build custom websites, AI employees, and intelligent automations that capture leads, streamline operations, and help your business grow—so you can spend less time managing your business and more time growing it.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={() => {
            window.location.href = "tel:+18885416125";
          }}
          aria-label="Call Amodeo Automations"
        >
          Book Your Free Strategy Call
        </Button>
        <Button
          variant="secondary"
          onClick={() => scrollToSection("journey")}
          aria-label="Scroll to the journey section"
        >
          See How It Works
        </Button>
      </div>
    </div>
  );
}
