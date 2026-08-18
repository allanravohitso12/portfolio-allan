import React from "react";
import { motion } from "framer-motion";
import { User, Code2, FolderGit2, Sparkles, Briefcase, GraduationCap, Globe, MessageSquare, Languages } from "lucide-react";
import ScrollReveal from "@/components/portfolio/ScrollReveal";
import { useApp } from "@/lib/AppContext";

const cardIcons = [User, Code2, FolderGit2, Sparkles];
const cardAccents = [
  { from: "#3B82F6", to: "#06B6D4" },
  { from: "#8B5CF6", to: "#6366F1" },
  { from: "#06B6D4", to: "#14B8A6" },
  { from: "#F59E0B", to: "#EF4444" },
];
const statIcons = [Code2, Briefcase, GraduationCap, Globe];

export default function AboutSection() {
  const { t } = useApp();

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.04] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #8B5CF6, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
              <User size={20} className="text-[#3B82F6]" />
            </div>
            <p className="text-sm font-semibold text-[#3B82F6] tracking-widest uppercase font-display">{t.about.label}</p>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 font-display tracking-tight">
            {t.about.title}
            <span className="text-gradient">{t.about.titleEnd}</span>
          </h2>
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] mb-14" />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {t.about.cards.map((card, i) => {
            const Icon = cardIcons[i];
            const accent = cardAccents[i];
            return (
              <ScrollReveal key={i} delay={0.1 + i * 0.12} direction="up">
                <motion.div
                  className="group relative glass-card rounded-2xl p-7 h-full overflow-hidden cursor-default border border-transparent hover:border-[#3B82F6]/10 transition-all duration-500"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div
                    className="absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700 pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${accent.from}, transparent 70%)` }}
                  />

                  <div className="relative z-10">
                    <div
                      className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                        boxShadow: `0 8px 24px ${accent.from}25`,
                      }}
                    >
                      <Icon size={22} className="text-white" />
                    </div>

                    <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-3 font-display">
                      {card.title}
                      <span
                        className="h-px flex-1 bg-gradient-to-r opacity-30 group-hover:opacity-60 transition-opacity"
                        style={{ backgroundImage: `linear-gradient(to right, ${accent.from}, transparent)` }}
                      />
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed">{card.text}</p>

                    <div
                      className="mt-6 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500"
                      style={{ background: `linear-gradient(to right, ${accent.from}, ${accent.to})` }}
                    />
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.2} className="mt-10">
          <div className="grid sm:grid-cols-2 gap-6">
            <motion.div
              className="glass-card rounded-2xl p-7 border border-transparent hover:border-[#3B82F6]/10 transition-all duration-500"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/10 flex items-center justify-center">
                  <MessageSquare size={20} className="text-[#8B5CF6]" />
                </div>
                <h3 className="text-lg font-semibold text-foreground font-display">Soft Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {t.about.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 rounded-lg bg-overlay text-muted-foreground border border-transparent hover:border-[#3B82F6]/10 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="glass-card rounded-2xl p-7 border border-transparent hover:border-[#3B82F6]/10 transition-all duration-500"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#06B6D4]/10 flex items-center justify-center">
                  <Languages size={20} className="text-[#06B6D4]" />
                </div>
                <h3 className="text-lg font-semibold text-foreground font-display">Langues</h3>
              </div>
              <div className="space-y-3">
                {t.about.languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between">
                    <span className="text-sm text-foreground font-medium">{lang.name}</span>
                    <span className="text-xs text-muted-foreground bg-overlay px-2.5 py-1 rounded-full">{lang.level}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {t.about.stats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <ScrollReveal key={stat.label} delay={0.1 + i * 0.08}>
                <motion.div
                  className="glass-card rounded-2xl p-5 text-center group cursor-default border border-transparent hover:border-[#3B82F6]/10 transition-all duration-300"
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-[#3B82F6]/15 transition-colors duration-300">
                    <Icon size={20} className="text-[#3B82F6] group-hover:text-[#06B6D4] transition-colors duration-500" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1 font-display">{stat.value}</div>
                  <div className="text-xs text-muted-foreground font-medium">{stat.label}</div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
