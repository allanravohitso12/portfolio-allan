import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  Database as DbIcon,
  ShoppingCart,
  Music,
  Landmark,
  Workflow,
  Globe2,
  FolderGit2,
} from "lucide-react";
import ScrollReveal from "@/components/portfolio/ScrollReveal";
import { useApp } from "@/lib/AppContext";

const projectIcons = [
  Landmark,
  ShoppingCart,
  Music,
  DbIcon,
  Globe2,
  Workflow,
];

const projectColors = [
  "#3B82F6",
  "#8B5CF6",
  "#06B6D4",
  "#3B82F6",
  "#8B5CF6",
  "#06B6D4",
];

const projectImages = [
  "https://placehold.co/600x400/3B82F6/ffffff?text=Digital+Banking",
  "https://placehold.co/600x400/8B5CF6/ffffff?text=Car-Show",
  "https://placehold.co/600x400/06B6D4/ffffff?text=PLAYMUSIQUE",
  "https://placehold.co/600x400/3B82F6/ffffff?text=Patrimoine",
  "https://placehold.co/600x400/8B5CF6/ffffff?text=WEB+RECONSTRUCT",
  "https://placehold.co/600x400/06B6D4/ffffff?text=Automatisation",
];

function ProjectCard({ project, icon, color, image, index }) {
  const cardRef = useRef(null);
  const Icon = icon;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--card-x", `${x}px`);
    cardRef.current.style.setProperty("--card-y", `${y}px`);
  };

  return (
    <ScrollReveal delay={0.05 + index * 0.1}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="relative glass-card rounded-2xl h-full group cursor-default overflow-hidden border border-transparent hover:border-[#3B82F6]/15 transition-all duration-500"
        whileHover={{
          y: -10,
          scale: 1.01,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
      >
        {/* Effet lumineux qui suit la souris */}
        <div
          className="absolute w-72 h-72 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${color}18, transparent 70%)`,
            left: "var(--card-x, 50%)",
            top: "var(--card-y, 50%)",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* Ligne lumineuse supérieure */}
        <div
          className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          }}
        />

        <div className="relative z-10">
          {/* Image du projet */}
          <div className="relative h-48 -mx-6 -mt-6 mb-5 overflow-hidden rounded-t-2xl">
            <motion.img
              src={image}
              alt={`Project illustration: ${project.title}`}
              className="w-full h-full object-cover"
              whileHover={{
                scale: 1.08,
              }}
              transition={{
                duration: 0.6,
                ease: [0.25, 0.1, 0, 1],
              }}
            />

            {/* Gradient sur l'image */}
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

            {/* Ligne lumineuse sur l'image */}
            <div
              className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
              }}
            />

            {/* Icône du projet */}
            <div
              className="absolute top-3 left-3 w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md transition-transform duration-300 group-hover:scale-110"
              style={{
                backgroundColor: `${color}25`,
                border: `1px solid ${color}40`,
              }}
            >
              <Icon
                size={20}
                style={{
                  color,
                }}
              />
            </div>
          </div>

          {/* Contenu du projet */}
          <div className="px-1 pb-1">
            {/* Titre + date */}
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-gradient transition-all duration-300 font-display">
                {project.title}
              </h3>

              <span className="text-xs text-muted-foreground font-medium bg-overlay px-2.5 py-1 rounded-full">
                {project.date}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1.5 rounded-lg bg-overlay text-muted-foreground group-hover:text-foreground group-hover:bg-[#3B82F6]/[0.06] transition-all duration-300 border border-transparent group-hover:border-[#3B82F6]/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}

export default function ProjectsSection() {
  const { t } = useApp();

  return (
    <section
      id="projects"
      className="relative py-32 overflow-hidden"
    >
      {/* Glow en arrière-plan */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.03] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #3B82F6, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          {/* En-tête de la section */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
              <FolderGit2
                size={20}
                className="text-[#3B82F6]"
              />
            </div>

            <p className="text-sm font-semibold text-[#3B82F6] tracking-widest uppercase font-display">
              {t.projects.label}
            </p>
          </div>

          {/* Titre */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-5 font-display tracking-tight">
            {t.projects.title}{" "}
            <span className="text-gradient">
              {t.projects.titleEnd}
            </span>
          </h2>

          {/* Sous-titre */}
          <p className="text-muted-foreground text-base max-w-xl mb-16">
            {t.projects.subtitle}
          </p>
        </ScrollReveal>

        {/* Grille des projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.projects.items.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              icon={projectIcons[i]}
              color={projectColors[i]}
              image={projectImages[i]}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}