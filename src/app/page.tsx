"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { generateResumePdf } from "@/lib/generateResumePdf";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main>
        <HeroSection onDownloadResume={generateResumePdf} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <TimelineSection />
        <ResumeSection onDownloadPdf={generateResumePdf} />
        <ContactSection />
      </main>
    </div>
  );
}
