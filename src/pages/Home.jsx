import React from "react";
import { AppProvider } from "@/lib/AppContext";
import AuroraBackground from "@/components/portfolio/AuroraBackground";
import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import QuotesSection from "@/components/portfolio/QuotesSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import AIAssistant from "@/components/portfolio/AIAssistant";

export default function Home() {
  return (
    <AppProvider>
    <div className="relative min-h-screen bg-background">
      <AuroraBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <QuotesSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <AIAssistant />
    </div>
    </AppProvider>
  );
}