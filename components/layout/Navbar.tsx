"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const links = [
  { label: "Home", targetId: "top" },
  { label: "Industries", targetId: "featured-work" },
  { label: "Process", targetId: "journey" },
  { label: "Contact", targetId: "contact" },
];

function scrollToSection(targetId: string) {
  if (typeof window === "undefined") return;

  const target = document.getElementById(targetId);

  if (!target) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top, behavior: "smooth" });
  window.history.replaceState(null, "", `#${targetId}`);
}

export function Navbar() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.targetId))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0.2, 0.4, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-5">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            scrollToSection("top");
          }}
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <span className="text-white">Amodeo</span>
          <span className="text-emerald-400">Automations</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          {links.map((link) => {
            const isActive = activeSection === link.targetId;

            return (
              <a
                key={link.label}
                href={`#${link.targetId}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(link.targetId);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative transition-colors duration-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${isActive ? "text-white" : ""}`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute -bottom-2 left-0 h-px w-full origin-left transition-all duration-300 ${isActive ? "scale-x-100 bg-emerald-400" : "scale-x-0 bg-transparent"}`}
                />
              </a>
            );
          })}
        </nav>

        <Button
          variant="secondary"
          className="hidden sm:inline-flex"
          onClick={() => {
            window.location.href = "tel:+18885416125";
          }}
          aria-label="Call Amodeo Automations"
        >
          Book Your Free Strategy Call
        </Button>
      </Container>
    </header>
  );
}
