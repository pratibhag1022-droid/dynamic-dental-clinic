import React from "react";
import HeaderHero from "@/components/HeaderHero";
import AboutSection from "@/components/AboutSection";
import TreatmentsSection from "@/components/TreatmentsSection";
import DoctorsSection from "@/components/DoctorsSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import EquipmentsSection from "@/components/EquipmentsSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import FloatingActions from "@/components/FloatingActions";

export default function HomePage() {
  return (
    <main>
      <HeaderHero />
      <AboutSection />
      <DoctorsSection />
      <TreatmentsSection />
      <GallerySection />
      <TestimonialsSection />
      <EquipmentsSection />
      <ContactSection />
      <FooterSection />
      <FloatingActions />
    </main>
  );
}
