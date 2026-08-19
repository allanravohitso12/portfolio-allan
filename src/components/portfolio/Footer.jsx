import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { useApp } from "@/lib/AppContext";

export default function Footer() {
  const { t, lang } = useApp();
  const year = new Date().getFullYear();

  const socials = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Mail, href: "mailto:hei.allan.3@gmail.com", label: "Email" },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6">
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          <div className="flex items-center gap-3">
            <img
              src="/benja.jpg"
              alt="Allan Patrick RAVOHITSOA"
              className="w-10 h-10 rounded-full object-cover border border-[#3B82F6]/30 shadow-lg shadow-[#3B82F6]/10"
            />
            <div>
              <div className="text-sm font-semibold text-foreground font-display">
                Allan Patrick RAVOHITSOA
              </div>
              <div className="text-xs text-muted-foreground">
                Développeur Full Stack
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-muted-foreground">
            <a href="#about" className="hover:text-[#3B82F6] transition-colors duration-300">
              À propos
            </a>
            <a href="#skills" className="hover:text-[#3B82F6] transition-colors duration-300">
              Compétences
            </a>
            <a href="#projects" className="hover:text-[#3B82F6] transition-colors duration-300">
              Projets
            </a>
            <a href="#contact" className="hover:text-[#3B82F6] transition-colors duration-300">
              Contact
            </a>
          </div>

          <div className="flex items-center justify-end gap-3">
            {socials.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-white hover:border-[#3B82F6]/40 hover:bg-[#3B82F6]/10 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            {t.footer.copyright.replace("{year}", year)}
          </p>
          <motion.a
            href="mailto:hei.allan.3@gmail.com"
            className="inline-flex items-center gap-1.5 text-xs text-[#3B82F6] hover:text-[#8B5CF6] transition-colors duration-300"
            whileHover={{ x: 2 }}
          >
            hei.allan.3@gmail.com
            <ArrowUpRight size={12} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
