"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";

const serviceOptions = [
  "Website",
  "AI Automation",
  "CRM",
  "SMS Automation",
  "AI Assistant",
  "Other",
];

const infoBlocks = [
  { label: "Email", value: "amodeoautomations@gmail.com" },
  { label: "Phone", value: "+1 (888) 541-6125" },
  { label: "Service Area", value: "Nationwide\nUnited States" },
];

type FormState = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  services: string[];
  details: string;
};

const initialFormState: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  services: [],
  details: "",
};

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setForm((current) => {
      const isSelected = current.services.includes(service);
      return {
        ...current,
        services: isSelected ? current.services.filter((item) => item !== service) : [...current.services, service],
      };
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!validateEmail(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.services.length) {
      nextErrors.services = "Select at least one service.";
    }
    if (!form.details.trim()) {
      nextErrors.details = "Please share a few details about your project.";
    }

    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: form.fullName.trim(),
        businessName: form.businessName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        services: form.services,
        details: form.details.trim(),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Unable to send message right now.");
      }

      setSubmitted(true);
      setErrors({});
      setForm(initialFormState);
    } catch {
      setSubmitError("We couldn’t send your message. Please try again shortly.");
      setSubmitted(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const helperText = useMemo(() => {
    if (!submitted) return null;
    return "Thank you! We’ve received your project inquiry and will get back to you as soon as possible.";
  }, [submitted]);

  return (
    <section id="contact" className="border-t border-white/10 bg-black/80 py-24 sm:py-28 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">GET IN TOUCH</p>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s Build Something
            <br />
            That Actually <span className="text-emerald-400">Moves</span>
            <br />
            Your Business Forward.
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            Tell us a little about your business and we&apos;ll reach out to schedule a free discovery call.
          </p>

          <form onSubmit={handleSubmit} className="mt-14 w-full max-w-3xl text-left">
            <div className="grid gap-6 sm:grid-cols-2">
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: "easeOut" }}>
                <label className="mb-2 block text-sm font-medium uppercase tracking-[0.24em] text-zinc-400" htmlFor="fullName">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  value={form.fullName}
                  onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
                  className="w-full rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-base text-white outline-none transition-all duration-300 ease-out focus:border-emerald-400/40 focus:bg-white/[0.05]"
                  placeholder="Jordan Lee"
                />
                {errors.fullName ? <p className="mt-2 text-sm text-emerald-300">{errors.fullName}</p> : null}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.04 }}>
                <label className="mb-2 block text-sm font-medium uppercase tracking-[0.24em] text-zinc-400" htmlFor="businessName">
                  Business Name
                </label>
                <input
                  id="businessName"
                  value={form.businessName}
                  onChange={(event) => setForm((current) => ({ ...current, businessName: event.target.value }))}
                  className="w-full rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-base text-white outline-none transition-all duration-300 ease-out focus:border-emerald-400/40 focus:bg-white/[0.05]"
                  placeholder="Your Business"
                />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}>
                <label className="mb-2 block text-sm font-medium uppercase tracking-[0.24em] text-zinc-400" htmlFor="email">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="w-full rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-base text-white outline-none transition-all duration-300 ease-out focus:border-emerald-400/40 focus:bg-white/[0.05]"
                  placeholder="you@example.com"
                />
                {errors.email ? <p className="mt-2 text-sm text-emerald-300">{errors.email}</p> : null}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.12 }}>
                <label className="mb-2 block text-sm font-medium uppercase tracking-[0.24em] text-zinc-400" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  id="phone"
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                  className="w-full rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-base text-white outline-none transition-all duration-300 ease-out focus:border-emerald-400/40 focus:bg-white/[0.05]"
                  placeholder="(555) 123-4567"
                />
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.16 }} className="mt-8">
              <label className="mb-4 block text-sm font-medium uppercase tracking-[0.24em] text-zinc-400">
                Services Needed *
              </label>
              <div className="flex flex-wrap gap-3">
                {serviceOptions.map((service) => {
                  const isSelected = form.services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium uppercase tracking-[0.24em] transition-all duration-300 ease-out ${isSelected ? "border-emerald-400/30 bg-emerald-400 text-black" : "border-white/15 bg-transparent text-zinc-300 hover:border-white/30 hover:text-white"}`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
              {errors.services ? <p className="mt-2 text-sm text-emerald-300">{errors.services}</p> : null}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }} className="mt-8">
              <label className="mb-2 block text-sm font-medium uppercase tracking-[0.24em] text-zinc-400" htmlFor="details">
                Project Details *
              </label>
              <textarea
                id="details"
                value={form.details}
                onChange={(event) => setForm((current) => ({ ...current, details: event.target.value }))}
                className="min-h-[180px] w-full rounded-[24px] border border-white/10 bg-white/[0.03] px-5 py-4 text-base text-white outline-none transition-all duration-300 ease-out focus:border-emerald-400/40 focus:bg-white/[0.05]"
                placeholder="Tell us about your business, your goals, and what you'd like to improve..."
              />
              {errors.details ? <p className="mt-2 text-sm text-emerald-300">{errors.details}</p> : null}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.24 }} className="mt-10 flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full border border-emerald-400/30 bg-emerald-400 px-7 py-3.5 text-sm font-medium uppercase tracking-[0.24em] text-black transition-all duration-300 ease-out hover:scale-[1.01] hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Send My Project"}
              </button>
            </motion.div>

            <AnimatePresence mode="wait">
              {submitError ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="mt-8 rounded-[24px] border border-emerald-400/20 bg-emerald-400/10 px-6 py-5 text-center"
                >
                  <p className="text-lg font-medium text-emerald-300">Unable to send</p>
                  <p className="mt-2 text-base leading-8 text-zinc-300">{submitError}</p>
                </motion.div>
              ) : null}
              {submitted && !submitError ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="mt-8 rounded-[24px] border border-emerald-400/20 bg-emerald-400/10 px-6 py-5 text-center"
                >
                  <p className="text-lg font-medium text-emerald-300">✓ Thank you!</p>
                  <p className="mt-2 text-base leading-8 text-zinc-300">
                    We&apos;ve received your project inquiry and will get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </form>

          <div className="mt-14 h-px w-full bg-white/10" />

          <div className="mt-10 grid w-full gap-8 text-left sm:grid-cols-3">
            {infoBlocks.map((block, index) => (
              <motion.div
                key={block.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
              >
                <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">{block.label}</p>
                <p className="mt-3 whitespace-pre-line text-lg leading-8 text-zinc-300">
                  {block.value}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-12 text-sm uppercase tracking-[0.24em] text-zinc-500">
            Every great partnership starts with a <span className="text-emerald-400">conversation.</span>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
