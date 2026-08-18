import React from "react";
import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Mail } from "lucide-react";
import { useApp } from "@/lib/AppContext";

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="relative py-12 border-t border-overlay">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <img
              src="/benja.jpg"
              alt="Allan Patrick RAVOHITSOA"
              className="w-8 h-8 rounded-full object-cover border border-[#3B82F6]/30"
            />
            <span className="text-sm text-muted-foreground">© {new Date().getFullYear()} Allan Patrick RAVOHITSOA</span>
          </motion.div>

          <motion.div
            className="flex items-center gap-1 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {t.footer.designed} <Heart size={14} className="text-[#3B82F6] mx-1" /> {t.footer.location}
          </motion.div>

          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {[
              { icon: Github, href: "https://github.com", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Mail, href: "mailto:hei.allan.3@gmail.com", label: "Email" },
            ].map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[#3B82F6]/20 transition-all duration-300 border border-transparent"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon size={16} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
