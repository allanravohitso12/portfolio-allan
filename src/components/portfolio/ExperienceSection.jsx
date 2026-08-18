import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";
import ScrollReveal from "@/components/portfolio/ScrollReveal";
import { useApp } from "@/lib/AppContext";

function TimelineItem({ item, index, type }) {
  const isWork = type === "work";
  const Icon = isWork ? Briefcase : GraduationCap;
  const color = isWork ? "#3B82F6" : "#8B5CF6";

  return (
    <ScrollReveal delay={0.1 + index * 0.1}>
      <motion.div
        className="relative pl-8 pb-10 last:pb-0 group"
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <ScrollReveal className="absolute left-[11px] top-8 bottom-0 w-px bg-overlay group-last:hidden" />
        <ScrollReveal
          className="absolute left-0 top-1.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300"
          style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
        >
          <Icon size={12} style={{ color }} />
        </ScrollReveal>

        <ScrollReveal className="glass-card rounded-xl p-5 group-hover:border-[#3B82F6]/10 transition-all duration-300 border border-transparent">
          <ScrollReveal className="flex items-center gap-2 mb-1.5">
            <Calendar size={12} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">{item.period}</span>
          </ScrollReveal>
          <h3 className="text-base font-semibold text-foreground mb-1 font-display">{item.title}</h3>
          <p className="text-sm font-semibold mb-3" style={{ color }}>{item.org}</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
          {item.tech && (
            <ScrollReveal className="flex flex-wrap gap-2 mt-4">
              {item.tech.map((tech) => (
                <span key={tech} className="text-xs px-2.5 py-1 rounded-md bg-overlay text-muted-foreground border border-transparent hover:border-[#3B82F6]/10 transition-all duration-300">{tech}</span>
              ))}
            </ScrollReveal>
          )}
        </ScrollReveal>
      </motion.div>
    </ScrollReveal>
  );
}

export default function ExperienceSection() {
  const { t } = useApp();

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <ScrollReveal className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-[0.03] blur-3xl"
        style={{ background: "radial-gradient(circle, #3B82F6, transparent 70%)" }}
      />

      <ScrollReveal className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <ScrollReveal className="flex items-center gap-3 mb-4">
            <ScrollReveal className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
              <Briefcase size={20} className="text-[#3B82F6]" />
            </ScrollReveal>
            <p className="text-sm font-semibold text-[#3B82F6] tracking-widest uppercase font-display">{t.experience.label}</p>
          </ScrollReveal>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-16 font-display tracking-tight">
            {t.experience.title} <span className="text-gradient">{t.experience.titleEnd}</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal className="grid lg:grid-cols-2 gap-16">
          <ScrollReveal>
            <ScrollReveal>
              <ScrollReveal className="flex items-center gap-3 mb-8">
                <ScrollReveal className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center">
                  <Briefcase size={16} className="text-[#3B82F6]" />
                </ScrollReveal>
                <h3 className="text-xl font-semibold text-foreground font-display">{t.experience.workTitle}</h3>
              </ScrollReveal>
            </ScrollReveal>
            {t.experience.work.map((item, i) => (
              <TimelineItem key={item.title} item={item} index={i} type="work" />
            ))}
          </ScrollReveal>

          <ScrollReveal>
            <ScrollReveal>
              <ScrollReveal className="flex items-center gap-3 mb-8">
                <ScrollReveal className="w-8 h-8 rounded-lg bg-[#8B5CF6]/10 flex items-center justify-center">
                  <GraduationCap size={16} className="text-[#8B5CF6]" />
                </ScrollReveal>
                <h3 className="text-xl font-semibold text-foreground font-display">{t.experience.eduTitle}</h3>
              </ScrollReveal>
            </ScrollReveal>
            {t.experience.education.map((item, i) => (
              <TimelineItem key={item.title} item={item} index={i} type="education" />
            ))}
          </ScrollReveal>
        </ScrollReveal>
      </ScrollReveal>
    </section>
  );
}
