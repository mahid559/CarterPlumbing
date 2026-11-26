"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TeamSection } from "@/components/TeamSection";
import { EstimateBannerSection } from "@/components/EstimateBannerSection";
import { OurWorkSection } from "@/components/OurWorkSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Footer } from "@/components/Footer";
import { EstimateModal } from "@/components/EstimateModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"appointment" | "estimate">(
    "appointment"
  );

  const handleOpenModal = (mode: "appointment" | "estimate" = "appointment") => {
    setModalMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-white text-[#121212]">
      <Navbar onOpenModal={handleOpenModal} />
      <main>
        <HeroSection onOpenModal={handleOpenModal} />
        <AboutSection onOpenModal={handleOpenModal} />
        <ServicesSection onOpenModal={handleOpenModal} />
        <TeamSection />
        <EstimateBannerSection onOpenModal={handleOpenModal} />
        <OurWorkSection onOpenModal={handleOpenModal} />
        <TestimonialsSection />
        <ProjectsSection onOpenModal={handleOpenModal} />
      </main>
      <Footer onOpenModal={handleOpenModal} />
      <EstimateModal
        open={modalOpen}
        mode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
