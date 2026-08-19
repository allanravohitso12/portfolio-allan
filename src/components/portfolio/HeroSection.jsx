import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Smartphone, Server, Download } from "lucide-react";
import GlowButton from "@/components/portfolio/GlowButton";
import ScrollReveal from "@/components/portfolio/ScrollReveal";
import { useApp } from "@/lib/AppContext";

const PROFILE_IMAGE = "/benja.jpg";

const specialtyIcons = [Code2, Layers, Smartphone, Server];

export default function HeroSection() {
  const { t, lang } = useApp();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = t.hero.roles;

  useEffect(() => {
    setRoleIndex(0);
    setDisplayedText("");
    setIsDeleting(false);
  }, [lang]);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;
    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => setDisplayedText(currentRole.slice(0, displayedText.length + 1)), 80);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => setDisplayedText(currentRole.slice(0, displayedText.length - 1)), 40);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ScrollReveal className="absolute inset-0 z-0">
        <ScrollReveal className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.06] blur-3xl"
          style={{ background: "radial-gradient(circle, #3B82F6, transparent 70%)" }}
        />
        <ScrollReveal className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(59,130,246,0.4) 1px, transparent 1px)`,
            backgroundSize: "40px 40px"
          }}
        />
      </ScrollReveal>

      <ScrollReveal className="relative z-10 max-w-6xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
        <ScrollReveal>
          <ScrollReveal delay={0.1}>
            <motion.div
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-xs font-semibold text-[#3B82F6] tracking-wide mb-8 border-[#3B82F6]/10"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {t.hero.available}
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <ScrollReveal className="space-y-1 mb-3">
              <p className="text-sm font-semibold text-[#3B82F6] tracking-widest uppercase font-display">RAVOHITSOA</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] font-display">
                <span className="text-foreground">Allan Patrick</span>
              </h1>
            </ScrollReveal>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <ScrollReveal className="h-10 mb-6">
              <span className="text-xl sm:text-2xl font-semibold text-[#3B82F6] font-display">
                {displayedText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="text-[#3B82F6]"
                >
                  |
                </motion.span>
              </span>
            </ScrollReveal>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg mb-10">
              {t.hero.description}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <ScrollReveal className="flex flex-wrap gap-3 mb-14">
              <GlowButton href="#projects">
                <Code2 size={16} />
                {t.hero.viewProjects}
              </GlowButton>
              <GlowButton href="#contact" variant="secondary">
                {t.hero.contactMe}
              </GlowButton>
              <GlowButton
                href="/CV-Ravohitsoa Fitokiana Allan Patrick.pdf"
                download="CV-Ravohitsoa Fitokiana Allan Patrick.pdf"
              >
                <Download size={16} />
                {t.hero.downloadCV}
              </GlowButton>
            </ScrollReveal>
          </ScrollReveal>

          <ScrollReveal delay={0.6}>
            <ScrollReveal className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {t.hero.specialties.map(({ label }, i) => {
                const Icon = specialtyIcons[i];
                return (
                  <motion.div
                    key={label}
                    className="glass-card rounded-xl p-4 text-center cursor-default group border border-transparent hover:border-[#3B82F6]/10 transition-all duration-300"
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <ScrollReveal className="w-10 h-10 rounded-lg bg-overlay group-hover:bg-[#3B82F6]/5 flex items-center justify-center mx-auto mb-2.5 transition-colors duration-300">
                      <Icon size={20} className="text-[#3B82F6] group-hover:text-[#06B6D4] transition-colors duration-300" />
                    </ScrollReveal>
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">{label}</span>
                  </motion.div>
                );
              })}
            </ScrollReveal>
          </ScrollReveal>
        </ScrollReveal>

        <ScrollReveal delay={0.3} direction="right" className="flex justify-center lg:justify-end">
          <ScrollReveal className="relative">
            <motion.div
              className="absolute -inset-6 rounded-full opacity-50"
              style={{
                background: "conic-gradient(from 0deg, #3B82F6, #8B5CF6, #06B6D4, #3B82F6)",
                filter: "blur(40px)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -inset-2 rounded-full opacity-80"
              style={{ background: "conic-gradient(from 0deg, #3B82F6, #8B5CF6, #06B6D4, #3B82F6)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-background shadow-2xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ScrollReveal className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 z-10" />
              <img
                src={PROFILE_IMAGE}
                alt="Allan Patrick RAVOHITSOA — Fullstack Developer"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              className="absolute -bottom-3 right-4 px-4 py-2 rounded-full glass-card border border-emerald-500/20 text-xs font-semibold text-emerald-400 shadow-lg"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="relative h-2 w-2 mr-1.5 inline-block">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {t.hero.availableBadge}
            </motion.div>
          </ScrollReveal>
        </ScrollReveal>
      </ScrollReveal>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ScrollReveal className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1 h-2 rounded-full bg-muted-foreground/60"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </ScrollReveal>
      </motion.div>
    </section>
  );
}
