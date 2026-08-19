import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/portfolio/ScrollReveal";
import { useApp } from "@/lib/AppContext";
import {
  Code2, Server, Database, Cloud, GitBranch, Layout, Smartphone,
  Terminal, FileCode, Braces, Cpu, Layers, PenTool, BarChart3, FileText
} from "lucide-react";

const skillCategories = [
  {
    color: "#3B82F6",
    skills: [
      { name: "React.js", icon: Braces, level: 90 },
      { name: "Next.js", icon: Layers, level: 85 },
      { name: "Vue.js", icon: Code2, level: 78 },
      { name: "JavaScript", icon: FileCode, level: 90 },
      { name: "HTML/CSS", icon: Layout, level: 92 },
      { name: "Tailwind CSS", icon: Code2, level: 88 },
      { name: "Bootstrap", icon: Smartphone, level: 80 },
      { name: "React Native", icon: Smartphone, level: 75 },
    ],
  },
  {
    color: "#8B5CF6",
    skills: [
      { name: "Java", icon: Cpu, level: 88 },
      { name: "Spring Boot", icon: Server, level: 85 },
      { name: "Python", icon: Terminal, level: 82 },
      { name: "Kotlin", icon: FileCode, level: 78 },
      { name: "Node.js", icon: Server, level: 80 },
      { name: "PHP", icon: Terminal, level: 75 },
      { name: "REST APIs", icon: Braces, level: 88 },
      { name: "Odoo", icon: Layers, level: 80 },
    ],
  },
  {
    color: "#06B6D4",
    skills: [
      { name: "PostgreSQL", icon: Database, level: 85 },
      { name: "MySQL", icon: Database, level: 82 },
      { name: "AWS", icon: Cloud, level: 78 },
      { name: "Git/GitHub", icon: GitBranch, level: 90 },
      { name: "Jira/Trello", icon: Layout, level: 80 },
      { name: "Postman", icon: Server, level: 85 },
      { name: "Linux", icon: Terminal, level: 82 },
      { name: "n8n", icon: GitBranch, level: 88 },
    ],
  },
  {
    color: "#F59E0B",
    skills: [
      { name: "Power BI", icon: BarChart3, level: 78 },
      { name: "UI/UX Design", icon: PenTool, level: 82 },
      { name: "Google Workspace", icon: Cloud, level: 85 },
      { name: "Word/Excel", icon: FileText, level: 88 },
    ],
  },
];

const marqueeSkills = [
  "React.js", "Next.js", "Vue.js", "Spring Boot", "Java", "Python", "Kotlin",
  "Node.js", "PHP", "PostgreSQL", "AWS", "Tailwind CSS", "JavaScript", "Git", "Odoo",
  "REST API", "JUnit", "Docker", "Linux", "HTML5", "CSS3", "n8n", "Power BI", "UI/UX",
];

export default function SkillsSection() {
  const { t } = useApp();

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-[0.03] blur-3xl"
        style={{ background: "radial-gradient(circle, #06B6D4, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
              <Code2 size={20} className="text-[#3B82F6]" />
            </div>
            <p className="text-sm font-semibold text-[#3B82F6] tracking-widest uppercase font-display">{t.skills.label}</p>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-16 font-display tracking-tight">
            {t.skills.title} <span className="text-gradient">{t.skills.titleEnd}</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mb-16">
          <div className="relative overflow-hidden py-4">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
            <motion.div
              className="flex gap-6 whitespace-nowrap"
              animate={{ x: [0, -1200] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-5 py-2.5 rounded-full glass-card text-sm text-muted-foreground font-medium hover:text-foreground hover:border-[#3B82F6]/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.08)] transition-all duration-300 cursor-default border border-transparent"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, ci) => (
            <ScrollReveal key={ci} delay={0.1 + ci * 0.15}>
              <motion.div
                className="glass-card rounded-2xl p-6 h-full group border border-transparent hover:border-[#3B82F6]/10 transition-all duration-500"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <h3 className="text-lg font-semibold text-foreground font-display">{t.skills.categories[ci].title}</h3>
                </div>
                <div className="space-y-4">
                  {cat.skills.map(({ name, icon: Icon, level }) => (
                    <div key={name} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Icon size={14} style={{ color: cat.color }} className="transition-transform duration-300 group-hover/skill:scale-110" />
                          <span className="text-sm text-muted-foreground group-hover/skill:text-foreground transition-colors duration-300">{name}</span>
                        </div>
                        <span className="text-xs font-semibold text-foreground">{level}%</span>
                      </div>
                      <div className="h-1.5 bg-overlay rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: cat.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
