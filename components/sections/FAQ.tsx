"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Container } from "@/components/ui/Container";

const faqs = [
  {
    question: "Do you only work with local businesses?",
    answer:
      "No. We work with businesses nationwide across the United States. Everything from planning and communication to launch can be completed remotely.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Most websites are completed within two to four weeks depending on the size of the project. Automation systems vary based on complexity, but we'll always provide a clear timeline before work begins.",
  },
  {
    question: "Can you automate my existing business?",
    answer:
      "Yes. Whether you already have software in place or you're starting from scratch, we can design automations that fit your existing workflow and scale with your business.",
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Absolutely. We provide ongoing maintenance, updates, improvements, and automation support so your systems continue performing long after launch.",
  },
  {
    question: "How do we get started?",
    answer:
      "Simply reach out through the contact form or give us a call. We'll schedule a discovery conversation to understand your business, discuss your goals, and recommend the best solution.",
  },
];

function FAQItem({ item, isOpen, onToggle }: { item: (typeof faqs)[number]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium tracking-tight text-zinc-200 sm:text-xl">{item.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="text-2xl text-emerald-300"
          aria-hidden="true"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-8 text-base leading-8 text-zinc-400 sm:text-lg">{item.answer}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-white/10 bg-black/80 py-24 sm:py-28 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">FAQ</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Questions,
            <br />
            <span className="text-emerald-400">Answered.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Everything you need to know before starting your project.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.08 }}
          className="mx-auto mt-16 w-full max-w-5xl"
        >
          <div className="divide-y divide-white/10">
            {faqs.map((item, index) => (
              <FAQItem
                key={item.question}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
          className="mx-auto mt-16 max-w-2xl text-center"
        >
          <p className="text-lg leading-8 text-zinc-400 sm:text-xl">
            Still have a question?
            <br />
            <span className="text-emerald-400">Let&apos;s talk.</span>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
