import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { useApp } from "@/lib/AppContext";

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

const responseMap = {
  fr: {
    skills: [
      "Allan maîtrise principalement Java, Spring Boot, ReactJS, Next.js, Python et Kotlin. Ses compétences couvrent aussi PostgreSQL, AWS, Tailwind CSS, n8n et Power BI.",
      "Ses compétences techniques incluent le développement backend Spring Boot, le frontend React/Next.js, ainsi que l'automatisation avec n8n et la gestion de bases de données PostgreSQL et MySQL.",
      "Allan est également à l'aise avec les outils DevOps comme Git et AWS, ainsi qu'avec des ERP comme Odoo 16 pour la gestion métier.",
    ],
    projects: [
      "Parmi ses projets : Digital Banking (API REST portefeuille virtuel), Car-Show (plateforme vente voitures Next.js), PLAYMUSIQUE (application mobile Kotlin), WEB RECONSTRUCT (analyse de sites web) et Automatisation de formulaires (n8n/Google Sheets).",
      "Ses projets notables incluent le Digital Banking avec tests unitaires JUnit, le Patrimoine financier avec coordination d'équipe, et le Car-Show avec Next.js et React-Admin.",
      "Il a développé Faceback (réseau social), WEB RECONSTRUCT (génération d'applications web complètes) et une automatisation de formulaires n8n, entre autres.",
    ],
    experience: [
      "Allan a été Développeur Back-End chez Madagascar Ground Handling (Juin-Octobre 2025), travaillant sur Odoo 16 avec Python et PostgreSQL pour la gestion des vols.",
      "Il a également réalisé des automatisations de formulaires avec n8n et Google Sheets, démontrant sa capacité à intégrer des outils no-code/low-code.",
      "Son expérience inclut le développement backend sous Odoo 16 et la participation à des projets académiques et professionnels variés.",
    ],
    education: [
      "Allan est diplômé d'une Licence en Informatique de la Haute École d'Informatique (HEI), obtenue en novembre 2025.",
      "Il a obtenu son Baccalauréat scientifique au Lycée J.J Rabearivelo en 2021 avant de poursuivre ses études supérieures à l'HEI.",
      "Sa formation à l'HEI lui a donné une solide base en développement logiciel, programmation orientée objet, modélisation de données et automatisation.",
    ],
    contact: [
      "Allan est actuellement disponible pour de nouvelles opportunités. Vous pouvez le contacter à hei.allan.3@gmail.com ou au +261 32 65 030 50.",
      "N'hésitez pas à envoyer un message via le formulaire de contact ou directement par email à hei.allan.3@gmail.com pour discuter de vos projets.",
      "Il est basé à Ambatolampy Tsimahafotsy, Madagascar, et ouvert à des opportunités professionnelles en développement fullstack ou en automatisation.",
    ],
    general: [
      "Je suis l'assistant d'Allan. Posez-moi une question précise sur ses compétences, ses projets, son expérience, sa formation ou ses coordonnées.",
      "Je peux vous renseigner sur le parcours, les projets et les compétences d'Allan. Quelle information recherchez-vous exactement ?",
    ],
  },
  en: {
    skills: [
      "Allan primarily masters Java, Spring Boot, ReactJS, Next.js, Python, and Kotlin. His technical skills also cover PostgreSQL, AWS, Tailwind CSS, n8n, and Power BI.",
      "His technical stack includes Spring Boot backend development, React/Next.js frontend, as well as automation with n8n and database management with PostgreSQL and MySQL.",
      "Allan is also proficient with DevOps tools like Git and AWS, and with ERP systems like Odoo 16 for business process management.",
    ],
    projects: [
      "His key projects include Digital Banking (REST API virtual wallet), Car-Show (car sales platform with Next.js), PLAYMUSIQUE (Kotlin mobile app), WEB RECONSTRUCT (website analysis), and Form Automation (n8n/Google Sheets).",
      "Notable projects: Digital Banking with JUnit unit testing, the Wealth management project with team coordination, and Car-Show built with Next.js and React-Admin.",
      "He has also developed Faceback (social network), WEB RECONSTRUCT (full web app generation), and n8n form automations, among others.",
    ],
    experience: [
      "Allan worked as a Back-End Developer at Madagascar Ground Handling (June-October 2025), developing with Odoo 16 (Python/PostgreSQL) for flight management.",
      "He also built form automations with n8n and Google Sheets, demonstrating his ability to integrate no-code/low-code tools.",
      "His experience includes backend development under Odoo 16 and participation in diverse academic and professional projects.",
    ],
    education: [
      "Allan holds a Bachelor's in Computer Science from the Haute École d'Informatique (HEI), obtained in November 2025.",
      "He earned his scientific Baccalauréat at Lycée J.J Rabearivelo in 2021 before pursuing higher studies at HEI.",
      "His training at HEI provided a strong foundation in software development, object-oriented programming, data modeling, and automation.",
    ],
    contact: [
      "Allan is currently available for new opportunities. You can reach him at hei.allan.3@gmail.com or +261 32 65 030 50.",
      "Feel free to send a message via the contact form or directly email hei.allan.3@gmail.com to discuss your projects.",
      "He is based in Ambatolampy Tsimahafotsy, Madagascar, and open to opportunities in fullstack development or automation.",
    ],
    general: [
      "I'm Allan's assistant. Ask me a precise question about his skills, projects, experience, education, or contact details.",
      "I can provide information about Allan's background, projects, and skills. What specific information are you looking for?",
    ],
  },
};

const keywordMap = {
  fr: {
    skills: ["compétence", "skill", "stack", "technologie", "tech", "langage", "framework", "outil", "maîtrise", "sait faire"],
    projects: ["projet", "project", "réalisé", "application", "app", "plateforme", "portfolio", "digital banking", "car-show", "playmusique", "patrimoine", "faceback", "reconstruct", "automatisation"],
    experience: ["expérience", "experience", "travail", "job", "stage", "entreprise", "poste", "développeur", "backend", "odoo", "madagascar ground handling"],
    education: ["diplôme", "formation", "licence", "baccalauréat", "bac", "école", "hei", "étude", "étudiant", "gradué", "diplomé"],
    contact: ["contact", "email", "mail", "téléphone", "phone", "joindre", "contacter", "disponible", "opportunité", "embauche", "localisation", "adresse"],
  },
  en: {
    skills: ["skill", "skills", "stack", "technology", "tech", "language", "framework", "tool", "master", "mastered", "proficient"],
    projects: ["project", "projects", "built", "app", "application", "platform", "portfolio", "digital banking", "car-show", "playmusique", "patrimoine", "wealth", "faceback", "reconstruct", "automation"],
    experience: ["experience", "work", "job", "internship", "company", "position", "developer", "backend", "odoo", "madagascar ground handling"],
    education: ["degree", "graduation", "bachelor", "baccalaureate", "school", "hei", "study", "student", "graduate", "graduated"],
    contact: ["contact", "email", "mail", "phone", "reach", "available", "opportunity", "hire", "location", "address"],
  },
};

function matchTopic(text, lang) {
  const lower = text.toLowerCase();
  const topics = keywordMap[lang] || keywordMap.en;
  let bestMatch = "general";
  let bestCount = 0;

  for (const [topic, keywords] of Object.entries(topics)) {
    const count = keywords.reduce((acc, kw) => acc + (lower.includes(kw) ? 1 : 0), 0);
    if (count > bestCount) {
      bestCount = count;
      bestMatch = topic;
    }
  }

  return bestMatch;
}

function getReply(text, lang) {
  const topic = matchTopic(text, lang);
  const replies = responseMap[lang]?.[topic] || responseMap.en.general;
  return replies[Math.floor(Math.random() * replies.length)];
}

export default function AIAssistant() {
  const { t, lang } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: t.ai.greeting },
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    setMessages([{ role: "assistant", content: t.ai.greeting }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 800));
      const reply = getReply(input, lang);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: t.ai.error }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center shadow-lg shadow-[#3B82F6]/30"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        animate={{ boxShadow: ["0 0 20px rgba(59,130,246,0.3)", "0 0 40px rgba(139,92,246,0.4)", "0 0 20px rgba(59,130,246,0.3)"] }}
        transition={{ duration: 3, repeat: Infinity }}
        aria-label="Open AI assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} className="text-white" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={22} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 h-[500px] max-h-[70vh] flex flex-col rounded-2xl overflow-hidden glass border-overlay shadow-2xl shadow-black/50"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-overlay bg-overlay-subtle">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center">
                  <Sparkles size={16} className="text-white" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-background" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-foreground font-display">{lang === "fr" ? "Assistant d'Allan" : "Allan's Assistant"}</div>
                <div className="text-xs text-emerald-400">{t.ai.online}</div>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] text-white rounded-br-md shadow-lg shadow-[#3B82F6]/20"
                        : "glass-card text-foreground rounded-bl-md border border-transparent"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="glass-card rounded-2xl rounded-bl-md border border-transparent">
                    <TypingDots />
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 border-t border-overlay bg-overlay-subtle">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t.ai.placeholder}
                  disabled={loading}
                  className="flex-1 bg-overlay border border-overlay rounded-xl px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-[#3B82F6]/40 focus:ring-1 focus:ring-[#3B82F6]/20 transition-all disabled:opacity-50"
                />
                <motion.button
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 flex-shrink-0 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center disabled:opacity-40 transition-opacity shadow-lg shadow-[#3B82F6]/20"
                  aria-label="Send"
                >
                  <Send size={15} className="text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
