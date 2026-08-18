import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import ScrollReveal from "@/components/portfolio/ScrollReveal";
import { useApp } from "@/lib/AppContext";

export default function QuotesSection() {
  const { t, lang } = useApp();
  const quotes = t.quotes;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [lang]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  const current = quotes[index];

  return (
    <section className="relative py-32 overflow-hidden">
      <ScrollReveal className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.03] blur-3xl"
        style={{ background: "radial-gradient(circle, #8B5CF6, transparent 70%)" }}
      />

      <ScrollReveal className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <ScrollReveal className="inline-flex items-center justify-center w-14 h-14 rounded-2xl glass-card mb-10 border border-[#3B82F6]/10">
            <Quote size={24} className="text-[#3B82F6]" />
          </ScrollReveal>
        </ScrollReveal>

        <ScrollReveal className="min-h-[200px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0, 1] }}
            >
              <ScrollReveal className="relative">
                <span className="absolute -top-8 -left-4 text-6xl text-[#3B82F6]/10 font-serif">"</span>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-light text-foreground leading-snug mb-8 max-w-3xl mx-auto tracking-tight font-display">
                  {current.text}
                </p>
              </ScrollReveal>
              <ScrollReveal className="flex flex-col items-center gap-2">
                <span className="text-lg font-semibold text-gradient font-display">{current.author}</span>
                <span className="text-sm text-muted-foreground">{current.role}</span>
              </ScrollReveal>
            </motion.div>
          </AnimatePresence>
        </ScrollReveal>

        <ScrollReveal className="flex items-center justify-center gap-2 mt-12">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="group p-1.5 rounded-full hover:bg-overlay transition-all duration-300"
              aria-label={`Quote ${i + 1}`}
            >
              <motion.span
                className={`block rounded-full transition-all duration-500 ${
                  i === index ? "w-8 bg-[#3B82F6]" : "w-2 bg-muted-foreground/30 group-hover:bg-muted-foreground/50"
                }`}
                style={{ height: 8 }}
              />
            </button>
          ))}
        </ScrollReveal>
      </ScrollReveal>
    </section>
  );
}
