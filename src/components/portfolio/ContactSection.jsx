import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/portfolio/ScrollReveal";
import GlowButton from "@/components/portfolio/GlowButton";
import { useApp } from "@/lib/AppContext";

export default function ContactSection() {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  const contactInfo = [
    { icon: Mail, label: t.contact.emailLabel, value: "hei.allan.3@gmail.com", href: "mailto:hei.allan.3@gmail.com" },
    { icon: Phone, label: t.contact.phoneLabel, value: "+261 32 65 030 50", href: "tel:+261326503050" },
    { icon: MapPin, label: t.contact.locationLabel, value: t.contact.locationValue, href: null },
  ];

  const copyEmail = () => {
    navigator.clipboard.writeText("hei.allan.3@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <ScrollReveal className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-[0.04] blur-3xl"
        style={{ background: "radial-gradient(circle, #3B82F6 0%, #8B5CF6 50%, transparent 70%)" }}
      />

      <ScrollReveal className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <ScrollReveal className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-xs font-semibold text-[#3B82F6] tracking-wide mb-4 border-[#3B82F6]/10">
            <Mail size={14} />
            {t.contact.label}
          </ScrollReveal>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight font-display tracking-tight">
            {t.contact.title} <span className="text-gradient">{t.contact.titleEnd}</span> {t.contact.titleSuffix}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto mb-12">{t.contact.description}</p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <ScrollReveal className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <GlowButton href="mailto:hei.allan.3@gmail.com">
              <Mail size={16} />
              hei.allan.3@gmail.com
              <ArrowUpRight size={14} />
            </GlowButton>
            <motion.button
              onClick={copyEmail}
              className="flex items-center gap-2 px-5 py-3 rounded-xl glass-card text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 border border-transparent hover:border-[#3B82F6]/10"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? t.contact.copied : t.contact.copyEmail}
            </motion.button>
          </ScrollReveal>
        </ScrollReveal>

        <ScrollReveal className="grid sm:grid-cols-3 gap-4">
          {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
            <ScrollReveal key={label} delay={0.3 + i * 0.1}>
              <motion.div
                className="glass-card rounded-2xl p-6 group cursor-default border border-transparent hover:border-[#3B82F6]/10 transition-all duration-500"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {href ? (
                  <a href={href} className="block">
                    <ScrollReveal className="w-10 h-10 rounded-lg bg-overlay group-hover:bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-3 transition-colors duration-300">
                      <Icon size={20} className="text-[#3B82F6] group-hover:text-[#06B6D4] transition-colors duration-300" />
                    </ScrollReveal>
                    <ScrollReveal className="text-xs text-muted-foreground mb-1.5 font-medium">{label}</ScrollReveal>
                    <ScrollReveal className="text-sm text-foreground font-medium">{value}</ScrollReveal>
                  </a>
                ) : (
                  <>
                    <ScrollReveal className="w-10 h-10 rounded-lg bg-overlay group-hover:bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-3 transition-colors duration-300">
                      <Icon size={20} className="text-[#3B82F6] group-hover:text-[#06B6D4] transition-colors duration-300" />
                    </ScrollReveal>
                    <ScrollReveal className="text-xs text-muted-foreground mb-1.5 font-medium">{label}</ScrollReveal>
                    <ScrollReveal className="text-sm text-foreground font-medium">{value}</ScrollReveal>
                  </>
                )}
              </motion.div>
            </ScrollReveal>
          ))}
        </ScrollReveal>
      </ScrollReveal>
    </section>
  );
}
