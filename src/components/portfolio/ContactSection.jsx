import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  User,
  MessageSquare,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import ScrollReveal from "@/components/portfolio/ScrollReveal";
import GlowButton from "@/components/portfolio/GlowButton";
import { useApp } from "@/lib/AppContext";

export default function ContactSection() {
  const { t } = useApp();

  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  const contactInfo = [
    {
      icon: Mail,
      label: t.contact.emailLabel,
      value: "hei.allan.3@gmail.com",
      href: "mailto:hei.allan.3@gmail.com",
    },
    {
      icon: Phone,
      label: t.contact.phoneLabel,
      value: "+261 32 65 030 50",
      href: "tel:+261326503050",
    },
    {
      icon: MapPin,
      label: t.contact.locationLabel,
      value: t.contact.locationValue,
      href: null,
    },
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hei.allan.3@gmail.com");

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Impossible de copier l'adresse email:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Supprimer le message de statut lorsqu'on recommence à écrire
    if (status) {
      setStatus(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setStatus({
        type: "error",
        message: "Veuillez entrer votre nom.",
      });
      return;
    }

    if (!formData.email.trim()) {
      setStatus({
        type: "error",
        message: "Veuillez entrer votre adresse email.",
      });
      return;
    }

    if (!formData.message.trim()) {
      setStatus({
        type: "error",
        message: "Veuillez écrire un message.",
      });
      return;
    }

    setIsSending(true);
    setStatus(null);

    try {
      /*
       * IMPORTANT :
       *
       * Cette partie doit appeler ton backend Base44.
       *
       * Exemple :
       *
       * const response = await base44.functions.invoke("sendContactEmail", {
       *   name: formData.name,
       *   email: formData.email,
       *   message: formData.message,
       * });
       *
       * Le backend devra ensuite envoyer l'email vers :
       * hei.allan.3@gmail.com
       */

      // TEMPORAIRE :
      // Remplace cette partie par ton appel à la fonction Base44.
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus({
        type: "success",
        message:
          "Votre message a bien été envoyé. Merci pour votre contact !",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);

      setStatus({
        type: "error",
        message:
          "Une erreur est survenue. Veuillez réessayer dans quelques instants.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
    >
      {/* Glow arrière-plan */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-[0.04] blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #3B82F6 0%, #8B5CF6 50%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* HEADER */}
        <ScrollReveal className="text-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-xs font-semibold text-[#3B82F6] tracking-wide mb-4 border border-[#3B82F6]/10">
            <Mail size={14} />
            {t.contact.label}
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight font-display tracking-tight">
            {t.contact.title}{" "}
            <span className="text-gradient">
              {t.contact.titleEnd}
            </span>{" "}
            {t.contact.titleSuffix}
          </h2>

          <p className="text-muted-foreground text-lg max-w-lg mx-auto mb-12">
            {t.contact.description}
          </p>
        </ScrollReveal>

        {/* EMAIL + COPY */}
        <ScrollReveal
          delay={0.2}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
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
            {copied ? (
              <Check
                size={14}
                className="text-emerald-400"
              />
            ) : (
              <Copy size={14} />
            )}

            {copied
              ? t.contact.copied
              : t.contact.copyEmail}
          </motion.button>
        </ScrollReveal>

        {/* FORMULAIRE */}
        <ScrollReveal delay={0.3}>
          <div className="max-w-3xl mx-auto glass-card rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/5">
            <div className="text-left mb-8">
              <h3 className="text-2xl font-bold text-foreground font-display mb-2">
                Envoyez-moi un message
              </h3>

              <p className="text-sm text-muted-foreground">
                Remplissez le formulaire ci-dessous et je vous
                répondrai dès que possible.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* NOM */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Nom
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    disabled={isSending}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-overlay border border-transparent focus:border-[#3B82F6]/40 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/10 text-foreground placeholder:text-muted-foreground transition-all duration-300 disabled:opacity-50"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Email
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    disabled={isSending}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-overlay border border-transparent focus:border-[#3B82F6]/40 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/10 text-foreground placeholder:text-muted-foreground transition-all duration-300 disabled:opacity-50"
                  />
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Message
                </label>

                <div className="relative">
                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-muted-foreground"
                  />

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Écrivez votre message..."
                    rows={6}
                    disabled={isSending}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-overlay border border-transparent focus:border-[#3B82F6]/40 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/10 text-foreground placeholder:text-muted-foreground transition-all duration-300 resize-none disabled:opacity-50"
                  />
                </div>
              </div>

              {/* NOTIFICATION */}
              <AnimatePresence mode="wait">
                {status && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                    }}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
                      status.type === "success"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <AlertCircle size={18} />
                    )}

                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* BOUTON */}
              <motion.button
                type="submit"
                disabled={isSending}
                whileHover={!isSending ? { scale: 1.02 } : {}}
                whileTap={!isSending ? { scale: 0.98 } : {}}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white font-semibold shadow-lg shadow-[#3B82F6]/20 hover:shadow-[#3B82F6]/30 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Envoyer le message
                    <ArrowUpRight size={15} />
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </ScrollReveal>

        {/* INFORMATIONS DE CONTACT */}
        <ScrollReveal
          delay={0.4}
          className="grid sm:grid-cols-3 gap-4 mt-8"
        >
          {contactInfo.map(
            ({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={label}
                className="glass-card rounded-2xl p-6 group cursor-default border border-transparent hover:border-[#3B82F6]/10 transition-all duration-500 text-center"
                whileHover={{ y: -6 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >
                {href ? (
                  <a
                    href={href}
                    className="block"
                  >
                    <div className="w-10 h-10 rounded-lg bg-overlay group-hover:bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-3 transition-colors duration-300">
                      <Icon
                        size={20}
                        className="text-[#3B82F6] group-hover:text-[#06B6D4] transition-colors duration-300"
                      />
                    </div>

                    <div className="text-xs text-muted-foreground mb-1.5 font-medium">
                      {label}
                    </div>

                    <div className="text-sm text-foreground font-medium">
                      {value}
                    </div>
                  </a>
                ) : (
                  <>
                    <div className="w-10 h-10 rounded-lg bg-overlay group-hover:bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-3 transition-colors duration-300">
                      <Icon
                        size={20}
                        className="text-[#3B82F6] group-hover:text-[#06B6D4] transition-colors duration-300"
                      />
                    </div>

                    <div className="text-xs text-muted-foreground mb-1.5 font-medium">
                      {label}
                    </div>

                    <div className="text-sm text-foreground font-medium">
                      {value}
                    </div>
                  </>
                )}
              </motion.div>
            )
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}